# Eye break reminder (archived source)

This bundle is **no longer installed**. It was moved here from
`default-workspace/eye-break-reminder` and its reminder now lives in the pet's
own Client bundle (`../client.js`, built from `../../work/client.template.js`),
where the pet's settings window controls it with the 护眼提醒 switch.

The files in this folder are kept as the source the behavior was ported from:

- the 20-minute active-time counter, which pauses while the window is hidden and
  counts only time with the conversation on screen;
- the reminder text, now spoken through the pet's speech strip so every line
  addresses its owner by the configured name;
- leaving the bubble to the pet's strip means the old ×, 45-second fade and
  hover-pause are gone: a line stays until the next one replaces it.

Do not add this folder to a profile as a bundle again; the pet owns the
behavior, and installing both would speak the reminder twice.
