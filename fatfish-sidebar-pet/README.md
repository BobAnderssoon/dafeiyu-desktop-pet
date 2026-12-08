# Fatfish sidebar pet

Turns the left sidebar into a character-first menu: the New Session row and the
menu's little leading glyphs are removed, the menu drops down, and a large
Fatfish bust sits in the opened space. She breathes, blinks, and sways a
fraction of a degree, so the flat art reads as a small 2.5D portrait.

## Credit and usage notice

The character is the community's Fatfish / Whale Girl (大肥鱼 / 鲸鱼娘), aggregated
by the community asset library **鲸鱼娘开源资产库**, maintained by TreapGoGo:
<https://treapgogo.github.io/deepseek-whale-girl/>. The base character is by
上善无形 and the DeepSeek maid redesign by ZipZipPipe, both released under
CC BY-NC-SA 4.0; the sticker GIFs the frames came from were adapted by ming
under the same terms. The busts here are derivative redraws of the library's
mature-proportion character sheet, not the original art. The library is
unofficial and unaffiliated with DeepSeek, and its MIT / CC BY-SA licenses cover
only its site code and its own prose, not the character sheets or community
submissions. This plugin claims no rights in the character design, grants no
commercial rights to it, and follows CC BY-NC-SA 4.0 for the character art. See
[`../NOTICE.md`](../NOTICE.md) for the full statement, the license chain, and how
to request removal of any asset.

## What it does

- **New Session removed.** A zero-render occupant in the `sidebar.session.action`
  HOC slot drops the button, and one CSS rule removes its now-empty row. Both the
  expanded button and the rail icon disappear.
- **Panel dock.** The shell's Plugins / Automation tasks / More row is moved out
  of the sidebar scroller into a fixed three-segment icon dock below the frame,
  12 px off its bottom edge. The dock spans the full sidebar column, so the three
  equal-width buttons grow and shrink with the sidebar. Unselected pills use the
  theme's neutral `--dsw-alias-border-l2` outline (`#ffffff1f`) and
  `--dsw-alias-label-secondary` glyph (`#cfd3d6`) with a transparent fill,
  matching the off DeepThink button. Only the currently selected panel
  (`aria-current="page"`) becomes a blue pill: `#4d6bfe` outline, `#8ea6ff`
  glyph, and a light translucent `rgba(142, 166, 255, 0.16)` fill. The pills sit
  on the sidebar with 6 px gaps, no bar and no shadow. The profile's
  `--dsw-alias-brand-primary` resolves to the near-black `#0f1115`, not the
  blue, so the blue is written as literals. Labels are hidden, the original distinct glyphs
  stay, and the More menu still opens from the dock.
  The row is not scrollable; it moves back to its original scroller home in the
  rail or drawer and whenever the frame is hidden.
- **Collapse toggle in the frame.** The shell's sidebar-collapse button is moved
  into the frame's top-left corner, always 8 px inside the rim on both axes,
  with a small blue glass button style. Because the frame is now placed from the
  physical window top, on a narrow sidebar it can sit under the native macOS
  traffic lights; the button itself cannot move the native controls. It is put
  back into the title strip / logo row when the sidebar collapses or the frame
  is hidden, so the rail's expand button still works.
- **Settings icon removed.** The Settings row loses its gear when that seat is
  present; its label and focus ring stay intact.
- **Physical-top placement.** The frame's side gap is
  `(column width - 310) / 2`; its top gap from the physical window top is the
  same number, so the whole frame moves down as the column widens. The native
  52 px title strip is underneath the frame rather than added to its top margin.
  On macOS the whole DeepSeek Harness brand row is removed. The frame, top gap,
  12 px dock gap and 48 px dock are reserved through the runtime `--ffc-band`
  property; the menu starts below the dock.
  Other platforms keep the brand row and hide only its mark.
- **The bust.** A square close-up of the supplied character, generated as a
  matched open-eye / closed-eye pair with Qwen Image Edit on Replicate, with a
  gentle closed-lip smile. It is drawn in the frame overlay, aligned to the
  measured sidebar column, and follows the column when it is dragged wider or
  narrower. It occupies the full 310 × 310 frame, styled like the icon pills
  below it: a 1 px DeepSeek-blue border, 10 px rounded corners, a very light
  translucent blue fill and no outer glow or drop shadow. The icon dock sits
  just below the frame.
- **Breathing, blinking, 2.5D sway.** A 5.4 s breathing scale, a 3.6 s two-frame
  blink (about 140 ms closed), and a 9.2 s ±2.6° perspective sway with a small
  lateral drift and a contact shadow that moves with it. The closed eyes and
  mouth are real edits of the same image, not painted patches. A warm glow
  behind the frame and a contact shadow separate it from the menu; the artwork
  fades out at the bottom so it does not end in a hard cut.
- **Three states.** The frame cross-fades between three busts: the neutral
  pose when nothing is streaming, the chin-on-hand analysis pose while the
  reasoning row carries `data-streaming`, and the working pose (upright head,
  glyph eyes) for every other streaming part, such as writing, tool calls and
  code runs. The working pose swaps both pupils to a random pair of the 26
  alien glyphs every 200 ms, so all 26 x 26 combinations are reachable; its two
  26-frame iris strips are 36 KB each. All three share the same breathing and
  the same 380 ms cross-fade.

## Speech and settings

A 38 px strip under the frame carries one line at a time, and a gear button
beside it opens the pet's own settings window, centered over the app; Escape,
the backdrop, or 完成 closes it. Every line opens by addressing its owner. The
name defaults to 老大 and is editable in that window. A task line stays on the
strip until its conversation is opened. A newer line takes the strip over
meanwhile; the older one waits its turn and comes back when the newer one is
read. A line with no conversation to wait for leaves after 10 seconds.

- **Task lines.** Green folder text for a finished turn
  (“老大，{folder}里的任务弄完了”), orange for an approval, question or plan
  review that is waiting (“老大，你瞅眼{folder}里的任务”). Each new line also
  flashes the strip's own outline in that colour: two 0.7 s pulses, restarted
  by every new line, so a repeated notice still reads as news. The eye-break
  line has no accent colour and leaves the outline alone. With reduced motion
  on, the accent outline stays lit instead of blinking. Both kinds read the
  Session stores rather than page text: a decision is listed only while it is
  unanswered, and the folder comes from that Session's `cwd`. Opening that
  conversation reads the line: it leaves the strip and the next waiting line
  appears. A line is not raised at all for the conversation already on screen,
  and an approval line also leaves as soon as its request is answered. Two
  finished turns in one Session share one line; a finished turn and a waiting
  decision in the same Session are two lines, and opening the conversation
  clears both. Clicking the line — or focusing it and pressing Enter — opens
  that conversation: it dispatches a click on the Session's own sidebar row,
  which is what a user click does, and the line leaves as the conversation opens.
- **Eye-break line.** After 20 minutes of visible time with the conversation on
  screen, “老大，咱得休息一下了”. This used to be the separate
  `@local/eye-break-reminder` bundle; the behavior now lives in this bundle and
  that bundle's source is archived under `eye-break/`.
- **Settings.** The name, the eye-break switch and the task-notice switch are
  stored in `localStorage` under `ffc.settings.v1`. With task notices off no
  task line is shown and a showing one is removed; with the eye-break switch off
  the 20-minute timer does not run.

## macOS notifications

A task that lands while the window is in the background also raises a macOS
notification, so the pet can reach the owner away from the screen.

- **When.** A turn finishes, or an approval, question or plan review starts
  waiting, and the DeepSeek Harness window is hidden or not focused. The strip
  keeps its own behaviour for the same event; the banner is the out-of-window
  half. A 3 s floor keeps a burst of events from stacking banners. The eye-break
  reminder also raises one, forced past the focus check because that reminder
  counts only time on screen and would otherwise never fire while you are away.
- **Text.** Title 大肥鱼, body “老大，来活了！” for a task, and
  “老大，咱再不休息眼睛要炸缸了” for the eye break, using the name from the pet's
  settings. The banner is deliberately fixed: the strip carries which folder and
  which Session.
- **Click.** Clicking the banner brings DeepSeek Harness forward: the helper
  activates the running app (`com.deepseek.dsh`), and launches it by bundle
  identifier if it is closed. The helper leaves right after posting, so a click
  relaunches it; the launch reads no `message.json` and therefore never posts a
  second banner — that missing file is how it tells the two launches apart.
- **Icon.** The pet's head, cropped from the same sprite the sidebar uses,
  edge-to-edge so the face fills the square and macOS's hairline frame sits on
  artwork rather than a white margin. Edge pixels are un-composited from the
  source matte first, so no grey rim survives. It is the notifier app's bundle icon
  and is also passed as the notification's attachment, so the portrait replaces
  the generic app icon.
- **The notifier app.** Notification Center takes the icon and the permission
  from the app that *posts*, and a Client module cannot start a process. The
  bundle therefore ships a small native notifier — Swift source, a universal
  binary, the plist and the icns in `notifier/`. The Host half assembles it on
  first use into `~/Library/Application Support/FatfishNotifier` and ad-hoc signs
  it: an unsigned bundle is refused notification authorization with
  `UNErrorDomain code 1`, and the signature has to be made after the files are in
  place. `notifier/build.sh` rebuilds the binary from `notifier/main.swift`.
- **Permission.** macOS asks once, for “大肥鱼”. Until it is allowed no banner
  appears; the strip is unaffected. The app can be muted later in System
  Settings.
- **Switch.** The 任务提示 switch in the pet's settings turns both the strip and
  the notifications off.

## Where it turns itself off

- Below 560 px viewport height: the band is 0 px, the pet is not drawn, and the
  menu returns to its normal position. On a short window the frame shrinks
  first (viewport height minus 340 px, never below 180 px) so the menu under the
  dock keeps its room; the bust stays square and the sprite scales with it. The icon and New Session removals stay.
- In the 56 px icon rail: the pet and the reserved band are dropped. The rail
  keeps its icon-only controls (minus New Session).
- In drawer mode (narrow window): the pet is hidden so it cannot float over the
  conversation, and the band is removed.
- While the sidebar is collapsing: the portrait is removed immediately, so it
  cannot hang over the conversation during the 150 ms slide; the panel row is
  put back into the sidebar in the same pass.

## Tuning

`FRAME`, `DOCK`, `DOCK_GAP`, `MIN_HEIGHT`, the sprite, and the timings are
constants in `client.js`. The module writes `--ffc-band`, `--ffc-top-gap`,
`--ffc-side`, `--ffc-frame-w` and `--ffc-frame-h` at runtime from the measured
column. The top gap is the side gap, measured from the physical window top; the
dock is `DOCK_GAP` below the frame, and the three segments share the full
sidebar width equally.
The variables are cleared whenever the frame is hidden, so the menu closes up.
The sprite is two 640 × 640 frames side by side (eyes open, eyes closed) in one
WebP; the thinking pose is a separate 640 × 640 transparent WebP. The frame
itself is CSS, so changing its rim does not touch either image.
The notice flash is the `ffc-notice-blink` keyframes in the `STYLE` sheet:
700 ms per pulse, two pulses, applied only while the strip carries a `done` or
`attention` line. `NOTICE_MS` now covers only the lines that time out on their
own (the eye-break nudge and another plugin's `window.__ffcSay` message).

## How the art was made

- Input: the supplied 1448 × 1086 character sheet, not redistributed in this
  repository. The old bust crop was
  `(20, 0) – (386, 470)`.
- The final pair took six 1024 × 1024 Qwen Image Edit passes on Replicate: eyes
  closed, mouth closed, then eyes open, and finally a flat magenta chroma-key
  background on each frame. Both frames share the pose, framing, outfit, mouth
  and lighting. Janus-Pro-7B on Replicate exposes only `image` + `question`
  (visual question answering), so it cannot generate or edit images.
- A dedicated BiRefNet matte was tried first, but it still kept white lace and
  hair highlights, so the final matte is a chroma key: the magenta background is
  removed by colour, the face/eyes/mouth are protected by a tight mask, saturated
  red/pink spill outside the face is removed, and bright low-saturation holes in
  the white lace, frills and hair highlights are filled back from the opaque
  neighbourhood. This is fully transparent, with no cream mat.
- A bottom alpha fade dissolves the waist edge into transparency. The pair is
  downscaled to 640 × 640 frames. Six Qwen edits cost about $0.18; future
  variants need Replicate credit.
- The chosen thinking bust is a Seedream 4.0 redraw from the current neutral
  avatar, made on a flat `#00ff00` screen with instructions for solid hair,
  solid white lace, gold buttons and a worried frown. Visible skin, white cloth,
  the navy outfit and gold trim are used to build a body/cloth mask and its
  convex hull. A green gap inside that hull and near visible body/cloth is
  filled with the nearest body/cloth colour; every other green gap is made
  transparent. One-pixel erosion removes the remaining fringe; no Gaussian blur
  is used, so the 1024 -> 640 downsample keeps a crisp edge.
- The 26 pupil glyphs in the working pose are the Autobot alphabet from the
  Transformers Wiki file [Autobot Translations.jpg](https://tfwiki.net/wiki/File:Autobot_Translations.jpg),
  designed by Jim Sorenson. Each glyph is cropped from that sheet and the 26 are
  packed into one strip per eye. See [`../NOTICE.md`](../NOTICE.md) for the
  source, its fair-use status, and the removal route.

## Limitations

- Placement depends on two stable anchors: `[data-sidebar-scrollport]` and the
  `[data-slot]` outlets for the New Session row, the brand mark, and the
  Settings trigger. A DSH release that renames them leaves the sidebar usable:
  the band, pet, and icon/New Session cleanup simply stop applying.
- Slot outlets carry an inline `display: contents`; any future rule that hides
  an outlet itself needs `!important` (the brand mark rule does).
- On non-macOS the expanded brand wordmark is also a New Session button in the
  shipped sidebar. The bundle hides the mark but leaves that wordmark button
  live; the macOS sidebar's New Session row was the only one, so that platform
  ends with no visible New Session control in the column.
- The portrait is decoration only; its frame is click-through. The docked panel
  buttons opt back into pointer events.
- The thinking swap watches the reasoning row's `data-streaming` attribute. A
  chat that hides or does not render reasoning will keep the neutral image.
- A task line is read by watching `retainedBy.mainView` on the Session list row,
  which only the conversation on screen holds. A release that renames that
  reference source leaves the lines waiting on the strip; an answered approval
  still leaves on its own.
- Notifications come from a separate helper app, so macOS attributes them to
  大肥鱼 rather than DeepSeek Harness, and the first install needs a write into
  Application Support plus an ad-hoc `codesign` run. When either fails the strip
  still works and the banner is simply silent. Notifications are macOS-only; the
  route reports `unsupported` elsewhere.
- A line opens its conversation by finding the sidebar row with
  `data-row-key="session:<id>"` and clicking it. Rows exist only while their
  workspace group is expanded; with the group collapsed, or on an archived row,
  the click has nothing to open and the line stays.
- The dock and the frame toggle move the owner's DOM nodes rather than
  re-rendering them. A DSH release that re-mounts those nodes or changes their
  structure can leave the dock or toggle slot empty; the plugin puts both back
  on their original parents on unmount.
