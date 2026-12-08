/**
 * macOS notification transport for the Fatfish pet.
 *
 * Notification Center takes the icon and the permission from the *app* that
 * posts, so this ships a tiny app bundle (FatfishNotifier.app) whose bundle icon
 * is the pet's head. The bundle is installed once into Application Support and
 * ad-hoc signed there: an unsigned bundle is refused notification authorization
 * with `UNErrorDomain code 1`, and the signature has to be made after the files
 * are in place.
 *
 * Only macOS is supported; every other platform reports `unsupported` so the
 * caller can stay silent.
 */

import { spawnSync } from 'node:child_process'
import { chmodSync, copyFileSync, existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const SUPPORT = join(homedir(), 'Library', 'Application Support', 'FatfishNotifier')
const PORTRAIT = join(HERE, 'pet-head.png')

/** Bump when the bundle's contents change, so an installed copy is replaced. */
const BUNDLE_VERSION = '9'

/** The pet's own name, shown as the notification's title. */
export const NOTIFICATION_TITLE = '大肥鱼'

const installTasks = new Map()

function install(support) {
  const app = join(support, 'FatfishNotifier.app')
  mkdirSync(join(app, 'Contents', 'MacOS'), { recursive: true })
  mkdirSync(join(app, 'Contents', 'Resources'), { recursive: true })
  const executable = join(app, 'Contents', 'MacOS', 'FatfishNotifier')
  copyFileSync(join(HERE, 'bin', 'FatfishNotifier'), executable)
  chmodSync(executable, 0o755)
  copyFileSync(join(HERE, 'appicon.icns'), join(app, 'Contents', 'Resources', 'appicon.icns'))
  /* The attachment is derived from the bundle icon, so the banner keeps its
     portrait even if the package's PNG is missing. */
  spawnSync('sips', ['-s', 'format', 'png', join(app, 'Contents', 'Resources', 'appicon.icns'), '--out', join(support, 'pet-head.png')], { encoding: 'utf8' })
  writeFileSync(join(app, 'Contents', 'Info.plist'), readFileSync(join(HERE, 'Info.plist')))
  /* Ad-hoc signature; without it macOS refuses to authorize the bundle. */
  const signed = spawnSync('codesign', ['--force', '--sign', '-', app], { encoding: 'utf8' })
  if (signed.status !== 0) {
    throw new Error('notifier bundle could not be signed: ' + (signed.stderr || '').trim())
  }
  writeFileSync(join(support, 'installed-version'), BUNDLE_VERSION)
}

/** Install the notifier bundle once per version; safe to call on every post. */
export function ensureNotifier(supportDir = SUPPORT) {
  const running = installTasks.get(supportDir)
  if (running !== undefined) return running
  const task = (async () => {
    const app = join(supportDir, 'FatfishNotifier.app')
    const stamp = join(supportDir, 'installed-version')
    if (existsSync(stamp) && existsSync(app)) {
      try {
        if (readFileSync(stamp, 'utf8').trim() === BUNDLE_VERSION) return
      } catch {
        /* fall through and reinstall */
      }
    }
    install(supportDir)
  })()
  installTasks.set(supportDir, task)
  task.catch(() => { installTasks.delete(supportDir) })
  return task
}

/**
 * Post one banner. Resolves to a result object; never rejects for a platform or
 * permission problem, so a caller can ignore notifications entirely.
 *
 * @param {{ body: string, title?: string }} message
 * @param {{ supportDir?: string }} [options] - `supportDir` exists for tests.
 * @returns {Promise<{ ok: boolean, reason?: string }>}
 */
export async function sendNotification(message, options = {}) {
  if (process.platform !== 'darwin') return { ok: false, reason: 'unsupported' }
  const body = String(message?.body ?? '').trim()
  if (body === '') return { ok: false, reason: 'empty' }
  const support = options.supportDir ?? SUPPORT
  try {
    await ensureNotifier(support)
  } catch (error) {
    return { ok: false, reason: 'notifier-unavailable: ' + String(error?.message ?? error) }
  }
  const app = join(support, 'FatfishNotifier.app')
  /* Hand the text over in a file: Launch Services drops `--args` when an instance
     is already alive, and picking up a stale message is worse than a delay. */
  const portrait = existsSync(join(support, 'pet-head.png'))
    ? join(support, 'pet-head.png')
    : existsSync(PORTRAIT) ? PORTRAIT : ''
  const payload = {
    title: String(message?.title ?? NOTIFICATION_TITLE),
    body,
    image: portrait,
  }
  try {
    writeFileSync(join(support, 'message.json.tmp'), JSON.stringify(payload))
    renameSync(join(support, 'message.json.tmp'), join(support, 'message.json'))
  } catch (error) {
    return { ok: false, reason: 'message-unwritable: ' + String(error?.message ?? error) }
  }
  /* Launch through Launch Services. A process started directly by the Host has no
     app activation, so macOS refuses the notification-authorization prompt. */
  const opened = spawnSync('open', ['-gn', '-a', app], { encoding: 'utf8' })
  if (opened.status === 0) return { ok: true }
  return { ok: false, reason: 'open-failed: ' + (opened.stderr || '').trim() }
}
