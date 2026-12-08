/**
 * Host half of the Fatfish sidebar pet bundle.
 *
 * The Client module decides *when* the owner wants a macOS banner — it is the
 * half that can see whether the window has focus. This half only carries the
 * request to the native notifier, because a Client module cannot start a process.
 *
 * Route: POST /api/fatfish/notify { text } -> { ok, reason? }
 */

import { sendNotification } from './notifier/notify.mjs'

export const inject = ['connection']

/** Nothing longer than a banner needs, and no control characters in the argv. */
const MAX_TEXT = 180

function json(value, status = 200) {
  return new Response(JSON.stringify(value), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  })
}

function bannerText(value) {
  return String(value ?? '')
    .replace(/[\u0000-\u001f\u007f]/gu, ' ')
    .replace(/\s+/gu, ' ')
    .trim()
    .slice(0, MAX_TEXT)
}

export function apply(ctx) {
  ctx.connection.fetch.register({
    path: '/api/fatfish/notify',
    methods: ['POST'],
    requestBody: 'buffered',
    fetch: async (request) => {
      let payload
      try {
        payload = await request.json()
      } catch {
        return json({ ok: false, reason: 'bad-body' }, 400)
      }
      const text = bannerText(payload?.text)
      if (text === '') return json({ ok: false, reason: 'empty' }, 400)
      const result = await sendNotification({ body: text })
      return json(result, result.ok ? 200 : 503)
    },
  })
}
