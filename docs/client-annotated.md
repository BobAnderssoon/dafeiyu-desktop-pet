# client.js, explained from the ground up

This is the code of `client.js`, divided from the whole file down to single functions and variables. The explanation is written as comments inside the code.

It starts with the world the file lives in, because the code cannot make sense without it. Then it gives the map, then walks each branch of the map.

## 0. The world this file lives in

### 0.1 The app is a program with a window

DeepSeek Harness is a program running on your computer. It has a window. Inside the window are the left menu, the chat, the buttons, and the pet.

The window is not painted by hand. It is a live page, drawn by a browser engine that comes bundled with the app — the part that turns the page's boxes and style rules into pixels on the screen. The page is a tree of boxes: a box for the window, boxes for rows, boxes for buttons, boxes for text.

- An **element** is one box.
- The **element tree** is the boxes inside boxes.
- When this guide says “the page,” it means the inside of the app window.

### 0.2 The page is only half the app

The operating system is the main program that runs your computer. It manages windows, permissions, and notifications. On a Mac it is macOS.

The page is deliberately limited. It can draw, read its own data, and send messages. It cannot open files, start programs, or ask the operating system to show a notification.

So the app runs a second part outside the page: the **computer-side part**. That part has the computer's permissions.

The two parts talk by messages. The page sends a message to an address; the computer-side part answers. `fetch` is the page's “send a message” function.

This plug-in has three parts:

```
┌────────────────────────────── app window ──────────────────────────────┐
│  the page (client.js)                                                  │
│  draws the boxes, the pet, the message line                            │
└──────────────────────────────────┬─────────────────────────────────────┘
                                   │ fetch: “please show a banner”
                                   ▼
                     computer-side part (index.js)
                                   │ starts
                                   ▼
                     tiny Mac app (main.swift)
                                   │ asks
                                   ▼
                     macOS notification center
```

- `client.js` — the page part. Everything you see.
- `index.js` — the computer-side part. It receives the page's message and starts the tiny Mac app.
- `main.swift` — the tiny Mac app. It owns the notification permission and shows the banner.

The app starts both parts when it starts: the window shows the page, and the computer-side part waits for messages.

Why three? The page cannot start a program. The computer-side part can. The computer-side part cannot show a notification as “大肥鱼”; the operating system ties the permission to an app identity, so a real little app does it.

### 0.3 The four tools the page part uses

**React — the screen builder.** Imagine a robot set builder. You give it a function that says “a row with these buttons.” When the data changes, it rebuilds only the parts that changed. The `h(...)` calls in the file are instructions to that builder. React's function names are `useState` for state, `useRef` for a ref, and `useEffect` for an effect.

**Slots — labeled sockets.** The app's screen has labeled sockets: one is “the New Session button,” one is “a layer over the whole window.” The app owns the socket and decides where it sits. A plug-in brings a component and plugs it in.

**Stores — live app data.** The app keeps lists: the conversations, which ones are running, which ones are waiting for you. A store is that list plus a way to be told when it changes. A component reads the part it cares about and redraws when that part changes.

**Style rules — the dress code.** A style rule says how a box looks: color, size, spacing, whether it is hidden, how it moves. A selector says which boxes the dress code applies to.

### 0.4 Words that keep coming back

| Word | Plain meaning |
|---|---|
| **function** | A named block of code. You already know these. |
| **variable** | A name for a value. You already know these. |
| **props** | The values a component receives from its parent. |
| **object** | A labeled bag of values, like `{ name: '大肥鱼', age: 3 }`. |
| **list** | An ordered row of values, like `[1, 2, 3]`. |
| **event** | Something that happens: a click, a key press, the page changing. |
| **handler** | A function attached to an event. |
| **callback** | A function you give to another function, to run later. |
| **element** | One box on the page. |
| **attribute** | A label on a box, such as `data-sidebar-toggle`. |
| **selector** | A pattern that finds boxes, such as `button` or `[data-sidebar-toggle]`. |
| **style rule** | Instructions for how boxes look. |
| **component** | A recipe for one part of the screen. `Pet` is one. |
| **render** | Build the boxes for the screen. |
| **state** | A value React watches. Like a whiteboard the robot checks; change it and the robot redraws. |
| **ref** | A value React does not watch. Like a note in your pocket; change it and the robot does nothing. |
| **effect** | A to-do that runs after the drawing, with an undo step. |
| **hook** | A phone line to the app's data. |
| **store** | A live list plus a phone line to it. |
| **slot** | A labeled socket. The app owns it; the plug-in fills it. |
| **picture data** | A picture written as text inside the file. |
| **JSON** | A text shape for labeled data, like `{ "name": "大肥鱼" }`. |
| **API call** | A message to another program. |
| **process** | A running program with its own memory. |
| **notification** | A banner the operating system shows outside the app window. |
| **screen reader** | A program that reads the screen aloud for blind users. |
| **permission** | The user's yes/no that lets an app notify. |
| **code signature** | A name tag the operating system checks before trusting an app. |
| **tag** | A box type: `div` is a general box, `span` is a small inline box, `button` is clickable. |
| **class name** | The label that connects a box to a style rule: `className: 'ffc-frame'` matches `.ffc-frame`. |

#### Code shapes you will see

The file uses a few short shapes of JavaScript. They are not new ideas; they are shortcuts.

- **`async` / `await`** — write a slow step as if it were a normal step. `await` means “wait here for the result.” A slow step is something like reading a file or starting a program.
- **`new Promise(...)`** — a box for a result that is not ready yet. The code puts the result in the box with `resolve(true)` and the failure in it with `resolve(false)`.
- **`try` / `catch`** — run code that may fail; if it fails, jump to the `catch` block instead of crashing.
- **`map` / `filter` / `some` / `forEach`** — list helpers: `map` changes every item, `filter` keeps the items that pass a test, `some` answers “does at least one item pass?”, and `forEach` runs a function once per item.
- **`...` (spread)** — copy the contents of an object or list into a new one, like `{ ...old, name: 'new' }`.
- **`?.`** — read a property only if the thing exists; otherwise give `undefined`.
- **`null`** — deliberately nothing. **`undefined`** — no value was given.
- **`import` / `export`** — share a function or value between files. `export` makes it available; `import` brings it in.
- **`=>`** — a short way to write a function.
- **`const { a, b } = value`** — unpack named parts of an object into variables.

### 0.5 How to read the code

- `//` and `/* … */` are the notes.
- `…` means lines were removed to keep the example short.
- `client.js:123` means line 123 in [client.js](../fatfish-sidebar-pet/client.js).
- The code is copied from the file; only the comments are new.

## 1. The map

The file has five jobs. Each job is a category.

| Category | Parts | Where | What it does |
|---|---|---|---|
| **A. Screen surgery** | A1–A5 | 57, 70–83, 909–987 | Removes or moves pieces that already exist. |
| **B. Space and art** | B1–B5 | 22–49, 85–329, 438–643, 1007–1023 | Measures the column, reserves a gap, draws and animates the pet, picks a pose. |
| **C. The message line** | C1–C5 | 331–375, 645–907, 1035–1047 | Reads app data, queues lines, shows one, flashes it. |
| **D. Settings and the outside world** | D1–D4 | 333–436, 736–753, 1026–1034 | Saves settings, opens the settings window, asks the computer side for a banner. |
| **E. Plumbing** | E1–E2 | 14–16, 1055–1069 | How the file loads and plugs itself into the app. |

```
client.js
├─ A. Screen surgery (change what is already there)
│  ├─ A1. Remove New Session
│  ├─ A2. Hide icons and gear
│  ├─ A3. Hide or keep the brand row
│  ├─ A4. Move the three menu buttons
│  └─ A5. Move the fold button
├─ B. Space and art (add the pet)
│  ├─ B1. Measure the column
│  ├─ B2. Reserve the gap
│  ├─ B3. Draw the frame
│  ├─ B4. Draw the character
│  └─ B5. Choose the pose
├─ C. The message line (tell the owner what happened)
│  ├─ C1. The queue's data
│  ├─ C2. Add, show, remove
│  ├─ C3. Where lines come from
│  └─ C4. Draw and flash
├─ D. Settings and the outside world
│  ├─ D1. Save and load settings
│  ├─ D2. The settings window
│  ├─ D3. Ask for a banner
│  └─ D4. The computer side and the Mac app
└─ E. Plumbing
   ├─ E1. The loader call
   └─ E2. The returned plug-in
```

The sections below follow the tree. Categories A–C are inside `client.js`. D also touches the computer-side file and the Mac helper; those files are named where they appear. Each part says what concept you need first, then shows the code.

## Category A — Screen surgery

This category does not create anything new. It finds pieces the app already drew and hides or moves them.

### A1. Remove New Session

**What you see:** the New Session button and its row are gone.

**Concept you need first:** a plug-in is an add-on: code the app loads to add a feature without changing the app itself. A slot can be a socket that lets the plug-in *replace* the content. The app puts the button into the socket. The plug-in is allowed to say “draw nothing instead.” But the row around the socket was drawn by the app, so removing the content leaves an empty row. That is why there are two steps.

#### A1.1 The function that returns nothing

```js
// client.js:1051-1053
// The app asks this function for the content of the New Session socket.
// `null` means "draw nothing", so no button is created.
function NoNewSession() {
  return null
}
```

#### A1.2 The registration

```js
// client.js:1058-1061
// `ctx.slots.inject` waits until the app has created the socket.
// `ctx.slots.register` then puts our function into that socket.
ctx.slots.inject('sidebar.session.action', () =>
  ctx.slots.register({
    name: 'sidebar.session.action',
    id: 'fatfish-no-new-session',
  }, NoNewSession))
```

#### A1.3 The style rule that removes the empty row

```css
/* client.js:57 */
/* The button is gone, but the row around it still has inner space.
   `:has(...)` means "the row that contains this socket". */
div:has(> [data-slot="sidebar.session.action"]) {
  display: none !important;
}
```

The order is: the app asks for content → the plug-in returns nothing → the row is empty → the style rule hides the empty row.

### A2. Hide the small icons and the gear

**What you see:** the menu keeps its words but loses the small pictures. Settings keeps its word but loses the gear.

**Concept you need first:** a style rule can target a child without removing the parent. `[aria-hidden="true"]` is a label that says “this box is decoration.” The selector finds the icon span inside each menu button, and the rule hides only that span. The `>` sign in a selector means “direct child”: the box on the right sits immediately inside the box on the left.

#### A2.1 The menu icons

```css
/* client.js:70-71 */
/* Hide the small icon inside each menu button.
   `[aria-hidden="true"]` marks the icon as decoration. */
div:has(> div > [data-sidebar-scrollport]) > div:has(> [data-sidebar-scrollport])
  > [data-sidebar-scrollport] > nav button > span[aria-hidden="true"] {
  display: none;
}
```

#### A2.2 The settings gear

```css
/* client.js:72 */
/* Hide only the gear picture. The row still works if you click the word. */
div:has(> div > [data-sidebar-scrollport]) [data-slot="settings.trigger"] svg {
  display: none;
}
```

### A3. Hide or keep the brand row

**What you see:** on a Mac, the row with the DeepSeek Harness name is removed. On other systems, the row stays and only the logo is hidden.

**Concept you need first:** `:has(...)` selects a parent because of what it contains. `:not(...)` excludes a case. The rule must not remove the row that holds the fold button, because in the narrow icon strip the fold button draws the brand mark inside itself.

#### A3.1 The macOS rule

```css
/* client.js:78-79 */
/* macOS: remove the whole brand row.
   The `:not(:has(...))` part protects a row that holds the fold button. */
html[data-platform="darwin"] div:has(> div > [data-sidebar-scrollport])
  > div:has([data-slot="sidebar.brand.mark"]):not(:has([data-sidebar-toggle])) {
  display: none !important;
}
```

#### A3.2 The rule for other systems

```css
/* client.js:82-83 */
/* Other systems: keep the row, hide only the logo.
   The `:not([data-sidebar-toggle] *)` part keeps the logo that the fold
   button draws inside itself when the sidebar is a narrow strip. */
div:has(> div > [data-sidebar-scrollport])
  [data-slot="sidebar.brand.mark"]:not([data-sidebar-toggle] *) {
  display: none !important;
}
```

### A4. Move the three menu buttons

**What you see:** the row with Plugins, Automation tasks, and More moves below the pet and becomes three equal buttons.

**Concept you need first:** the row is a live element. Moving it is like moving a real shelf of buttons: the buttons are the same buttons, so their click behavior still works. Copying the row would create look-alikes that do nothing. The code also needs to remember where the row came from, so it can put it back.

#### A4.1 The memory boxes

```js
// client.js:909-910
// A ref survives redraws without causing one.
// navRef: the row. homeRef: the element that held the row.
const navRef = useRef(null)
const homeRef = useRef(null)
```

#### A4.2 Find, move, and restore

```js
// client.js:914-940 (trimmed)
useEffect(() => {
  const sync = () => {
    // Find the row once: either it is already in the pet's box, or it is
    // still in the menu. `querySelector` searches the page.
    if (navRef.current === null) {
      const nav = document.querySelector('.ffc-navhost > nav')
        || document.querySelector('[data-sidebar-scrollport] > nav')
      if (nav !== null) {
        navRef.current = nav
        // `parentElement` is the element that held the row.
        homeRef.current = nav.parentElement

        // The text labels are hidden by a style rule, so copy each
        // screen-reader label into a tooltip.
        nav.querySelectorAll('button').forEach(button => {
          if (button.title === '') button.title = button.getAttribute('aria-label') || ''
        })
      }
    }

    const nav = navRef.current
    const home = homeRef.current
    if (nav === null || home === null) return

    if (box !== null) {
      // `box` is the measured rectangle from B1; `null` means the pet is hidden.
      // The pet is shown: move the same element into the pet's button box.
      const host = document.querySelector('.ffc-navhost')
      if (host !== null && nav.parentElement !== host) host.appendChild(nav)
    } else if (nav.parentElement !== home) {
      // The pet is hidden: put the row back where it came from.
      home.insertBefore(nav, home.firstChild)
    }
  }

  sync()

  // The app may draw the row after the plug-in first looks, so try again.
  const timers = [80, 250, 700, 1500].map(ms => window.setTimeout(sync, ms))
  return () => timers.forEach(id => window.clearTimeout(id))
}, [box])
```

#### A4.3 The style rule that makes it a dock

```css
/* client.js:123-167 (trimmed) */
/* The box that holds the moved row, at the bottom of the pet area. */
.ffc-navhost {
  position: absolute; left: 0; right: 0; bottom: 0; height: 48px; …
}

/* The row itself: a horizontal row, 6px gaps, 4px inner space. */
.ffc-navhost nav {
  display: flex; flex-direction: row; gap: 6px; padding: 4px; …
}

/* Each child takes an equal share of the width. */
.ffc-navhost nav > * { flex: 1 1 0 !important; width: 0 !important; … }

/* Each button: 40px tall, rounded, neutral outline. */
.ffc-navhost nav button { height: 40px !important; … border: 1px solid …; … }

/* The selected button: blue fill, blue border, lighter blue icon. */
.ffc-navhost nav > div:has(button[aria-current="page"]) button {
  background: rgba(142, 166, 255, 0.16) !important;
  border-color: #4d6bfe !important;
  color: #8ea6ff !important;
}
```

`aria-current="page"` is the marker the app puts on the selected button. `:has(...)` lets the rule find the wrapper around that button.

### A5. Move the fold button

**What you see:** the button that folds the sidebar moves to the pet's top-left corner.

**Concept you need first:** the top strip of the window is a drag area — pressing it and moving the mouse moves the whole window. A button placed there must opt out, or clicking it would drag the window instead of folding the sidebar.

#### A5.1 Find, move, and restore

```js
// client.js:951-952
const toggleRef = useRef(null)
const toggleHome = useRef(null)
```

```js
// client.js:955-979 (trimmed)
useEffect(() => {
  const sync = () => {
    if (toggleRef.current === null) {
      // Find the button by its label. `[data-sidebar-toggle]` is the
      // attribute the app puts on the fold button.
      const button = document.querySelector('.ffc-togglehost button')
        || document.querySelector('[data-sidebar-toggle]')
      if (button !== null) {
        toggleRef.current = button
        toggleHome.current = button.parentElement
        if (button.title === '') button.title = button.getAttribute('aria-label') || ''
      }
    }

    const button = toggleRef.current
    const home = toggleHome.current
    if (button === null || home === null) return

    if (box !== null) {
      // `box` is the measured rectangle; `null` means the pet is hidden.
      const host = document.querySelector('.ffc-togglehost')
      if (host !== null && button.parentElement !== host) host.appendChild(button)
    } else if (button.parentElement !== home) {
      home.insertBefore(button, home.firstChild)
    }
  }

  sync()
  const timers = [80, 250, 700, 1500].map(ms => window.setTimeout(sync, ms))
  return () => timers.forEach(id => window.clearTimeout(id))
}, [box])
```

#### A5.2 The no-drag rule

```css
/* client.js:171 */
/* The top strip of the window is a drag area. Opt out, or clicking the
   button would drag the window instead of folding the sidebar. */
.ffc-togglehost, .ffc-togglehost button { -webkit-app-region: no-drag; }
```

## Category B — Space and art

This category adds something new: it measures the left column, reserves a gap, and draws the pet in that gap.

Everything in B and C happens inside one component, `Pet`. It receives `props` (the app's data hooks) and returns the whole pet area.

```js
// client.js:508
function Pet(props) {
  // … all the state, effects, and drawing in B and C …
}
```

### B1. Measure the column

**What you see:** nothing yet. This is the math that decides how much room the pet needs.

**Concept you need first:** every box on the page has a position and a size. `getBoundingClientRect()` asks the browser “where is this box, and how big is it?” The answer is in pixels from the top-left corner of the window. The code also writes named numbers into the style rules; those names begin with `--` and are called **style variables**.

#### B1.1 Find the column

```js
// client.js:451-458
// Find the left column.
// `[data-sidebar-scrollport]` is a marker the app puts on the menu area
// only while the sidebar is expanded.
function columnRoot() {
  const port = document.querySelector('[data-sidebar-scrollport]')
  if (port === null) return null
  const region = port.parentElement
  const root = region === null ? null : region.parentElement
  return root === undefined ? null : root
}
```

The menu area is inside a region, which is inside the column. The function walks up two levels.

#### B1.2 Stop when the pet should not be shown

```js
// client.js:460-466 (the start of measure)
function measure() {
  // Too short a window: the pet would crowd the menu.
  if (window.innerHeight <= MIN_HEIGHT) return null

  // The sidebar is folded into the narrow icon strip.
  if (document.querySelector('[data-sidebar-collapsed]') !== null) return null

  const root = columnRoot()
  if (root === null) return null

  // The column is a drawer: on a narrow window the menu slides over the chat.
  // `role="dialog"` is the app's marker for the drawer.
  if (root.getAttribute('role') === 'dialog') return null

  const rect = root.getBoundingClientRect()
  // Too narrow to fit a useful pet.
  if (rect.width < 200) return null
```

#### B1.3 Pick the pet's size

```js
// client.js:468-477
  const port = root.querySelector('[data-sidebar-scrollport]')
  if (port === null) return null
  const region = port.parentElement
  if (region === null) return null

  // Leave 340px for the menu on a short window. The pet gives way first.
  const heightCap = Math.max(180, Math.min(FRAME, window.innerHeight - 340))

  // The pet is square, and it must fit inside the column with 8px on each side.
  const frameWidth = Math.min(heightCap, Math.floor(rect.width - 16))
  if (frameWidth < 120) return null

  // Center it: the same gap on the left and the right.
  const side = Math.round((rect.width - frameWidth) / 2)
  const frameHeight = Math.round(frameWidth / RATIO)
```

#### B1.4 Add up the space

```js
// client.js:478-479
  const bandTop = Math.round(rect.top)

  // Top gap + pet + 12px gap + 46px speech area + 48px button row.
  const bandHeight = side + frameHeight + DOCK_GAP + SPEECH + DOCK
```

The 46px speech area holds the 38px line and an 8px gap. The 48px button row is the dock under it.

#### B1.5 Find the menu's natural top

```js
// client.js:480-483
  const regionTop = region.getBoundingClientRect().top
  const regionMargin = Number.parseFloat(getComputedStyle(region).marginTop) || 0

  // The menu's top before the old gap is counted.
  const contentTop = Math.round(regionTop - regionMargin)

  // Where the menu must start. Subtracting the old gap stops the gap
  // from growing on every measurement.
  const marginValue = bandTop + bandHeight - contentTop
```

This is the most important line in the file. Without the subtraction, every measurement would add the whole gap again, like pushing a book down the table every time you measure it.

#### B1.6 Write the numbers for the style rules

```js
// client.js:484-489
  const style = document.documentElement.style
  style.setProperty('--ffc-band', marginValue + 'px')
  style.setProperty('--ffc-top-gap', side + 'px')
  style.setProperty('--ffc-side', side + 'px')
  style.setProperty('--ffc-frame-w', frameWidth + 'px')
  style.setProperty('--ffc-frame-h', frameHeight + 'px')
```

`document.documentElement` is the page's root box. The style rules read these five named values.

#### B1.7 Tell the pet where to paint

```js
// client.js:490-496
  return {
    left: Math.round(rect.left),
    top: bandTop,
    width: Math.round(rect.width),
    height: bandHeight,
  }
}
```

### B2. Reserve the gap

**What you see:** the menu starts lower, and the pet sits in the gap.

**Concept you need first:** normal page boxes push each other down. The pet is not in that normal row; it is drawn on top, pinned to the window. The space is made by adding an outside gap (a **margin**) to the menu. The pet is like a poster taped over a shelf: the shelf needs to be moved down, or the poster covers it.

#### B2.1 The style rule that pushes the menu down

```css
/* client.js:52-54 */
/* `:root` means the whole page. These are the fallback values, and a
   fallback for a short window. */
:root {
  --ffc-band: 0px;
  --ffc-top-gap: 0px;
  --ffc-side: 0px;
  --ffc-frame-w: 310px;
  --ffc-frame-h: 310px;
}
@media (max-height: 560px) {
  :root { --ffc-band: 0px; }
}

/* client.js:61-63 */
/* The 4px is the shell's normal gap; --ffc-band is the measured gap.
   `calc(...)` adds the two values. */
div:has(> div > [data-sidebar-scrollport]) > div:has(> [data-sidebar-scrollport]) {
  margin-top: calc(4px + var(--ffc-band));
}
```

#### B2.2 Pin the drawing area

```css
/* client.js:85-88 */
/* `position: fixed` pins the box to the window, so it stays put while
   the menu scrolls under it. `pointer-events: none` lets clicks pass
   through the empty parts. */
.ffc-band {
  position: fixed;
  z-index: 4;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  pointer-events: none;
  overflow: visible;
}
```

```js
// client.js:509
// `box` is the measured rectangle; `setBox` redraws when it changes.
const [box, setBox] = useState(null)

// client.js:989-996
const bandStyle = box === null
  ? { display: 'none' }
  : {
      left: box.left + 'px',
      top: box.top + 'px',
      width: box.width + 'px',
      height: box.height + 'px',
    }
```

This box is the pet's stage. It is pinned to the window, so it stays in place while the menu scrolls under it.

#### B2.3 Watch for changes

```js
// client.js:531-577 (trimmed)
useEffect(() => {
  let frame = 0
  let observer = null

  // Measure, clear the numbers if the pet must hide, then store the box.
  const apply = () => {
    const next = measure()
    if (next === null) resetVars()
    setBox(prev => (same(prev, next) ? prev : next))
  }

  // Watch the column's size. `ResizeObserver` is a size watchdog.
  const rebind = () => {
    if (observer !== null) observer.disconnect()
    observer = null
    const root = columnRoot()
    if (root !== null && typeof ResizeObserver === 'function') {
      observer = new ResizeObserver(() => schedule())
      observer.observe(root)
    }
  }

  // Wait for the next screen refresh, then measure once.
  // A burst of changes therefore costs one measurement, not ten.
  const schedule = () => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => {
      rebind()
      apply()
    })
  }

  // A watchdog reports page changes: new elements, changed text, or the
  // three marks that mean the sidebar moved.
  const watch = new MutationObserver(schedule)
  watch.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['data-sidebar-scrollport', 'data-sidebar-collapsed', 'role'],
  })

  window.addEventListener('resize', schedule)
  const retries = [80, 250, 700, 1500].map(ms => window.setTimeout(schedule, ms))
  schedule()

  return () => {
    cancelAnimationFrame(frame)
    retries.forEach((id) => window.clearTimeout(id))
    window.removeEventListener('resize', schedule)
    watch.disconnect()
    if (observer !== null) observer.disconnect()
  }
}, [])
```

Three watchdogs are used because the column can change in three ways: the page redraws, the column resizes, or the window resizes. The 80/250/700/1500 millisecond retries cover the app drawing the sidebar after the plug-in starts.

#### B2.4 The two small helpers

```js
// client.js:438-449
// `same` compares two boxes. If the left, top, width, and height are the
// same, the screen does not need to redraw.
const same = (a, b) => a === b
  || (a !== null && b !== null && a.left === b.left && a.top === b.top
    && a.width === b.width && a.height === b.height)

// `resetVars` removes the five style variables, so the style rules fall
// back to 0 and the menu closes up.
function resetVars() {
  const style = document.documentElement.style
  for (const name of ['--ffc-band', '--ffc-top-gap', '--ffc-side', '--ffc-frame-w', '--ffc-frame-h']) {
    style.removeProperty(name)
  }
}
```

### B3. Draw the frame

**What you see:** a rounded square with a thin border and blue corner accents. Inside it is the pet.

**Concept you need first:** boxes can be stacked. A box can be taken out of the normal row and placed at exact coordinates inside its parent box; `position: absolute` does that. `z-index` decides which stacked box is on top. `overflow: hidden` clips anything that sticks out. The frame is a box that clips the drawings.

#### B3.1 The sizes and timings

```js
// client.js:22-36
// The fixed numbers that control the pet's size and timing.
const FRAME = 310          // biggest pet width, in pixels
const DOCK = 48            // height of the menu button row
const SPEECH = 46          // 38px line + 8px gap
const DOCK_GAP = 12        // gap under the pet
const RATIO = 1            // square
const MIN_HEIGHT = 560     // hide the pet below this window height
const NOTICE_MS = 10000    // life of a line not tied to a conversation
```

#### B3.2 The frame's style rule

```css
/* client.js:100-103 */
/* The frame is the rounded square. `overflow: hidden` clips the picture. */
.ffc-frame {
  position: relative;
  width: 100%;
  height: 100%;
  box-sizing: border-box; /* the border counts inside the size */
  border: 1px solid var(--dsw-alias-border-l2, #ffffff1f);
  border-radius: 10px;
  overflow: hidden;
  background: transparent;
  box-shadow: none;
}
```

#### B3.3 The figure that holds the frame

```css
/* client.js:89-98 */
/* The stage gives the sway a 3D look. */
.ffc-stage {
  perspective: 900px;
  …
}

/* The figure uses the measured width, height, side gap, and top gap.
   It holds the frame and applies the sway. */
.ffc-figure {
  position: relative;
  width: var(--ffc-frame-w);
  height: var(--ffc-frame-h);
  margin-left: var(--ffc-side);
  margin-top: var(--ffc-top-gap);
  transform-origin: 50% 100%;
  animation: ffc-sway 9.2s ease-in-out infinite;
  …
}
```

#### B3.4 The blue corner accents

```css
/* client.js:104-118 (trimmed) */
/* A second border, drawn only at the four corners.
   The mask keeps four small circles; everything else is transparent. */
.ffc-frame::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 10px;
  pointer-events: none; /* clicks pass through the border */
  z-index: 5;
  border: 2px solid #4d6bfe;
  -webkit-mask: radial-gradient(circle at 0 0, #000 0 20px, transparent 21px), …;
  mask: radial-gradient(circle at 0 0, #000 0 20px, transparent 21px), …;
}
```

#### B3.5 Stack the three drawings

```js
// client.js:1014-1023 (trimmed)
// `h` is the app's short name for "make an element"; `className` is the
// element's style name. `glyphs` is the two eye frame numbers (B4.6);
// `EYE_L_BOX` and `EYE_R_BOX` are the patch positions (B4.6).
// Three drawings are stacked in the frame. A style rule shows one,
// depending on the pose name on the band.
h('div', { className: 'ffc-figure' },
  h('div', { className: 'ffc-frame' },
    h('div', { className: 'ffc-slot ffc-slot-neutral' },
      h('div', { className: 'ffc-fish' })),
    h('div', { className: 'ffc-slot ffc-slot-analyzing' },
      h('div', { className: 'ffc-analyzing' })),
    h('div', { className: 'ffc-slot ffc-slot-work' },
      h('div', { className: 'ffc-thinking' },
        h('div', { className: 'ffc-eye', style: eyeStyle(EYE_L_BOX, EYES_L, glyphs.l) }),
        h('div', { className: 'ffc-eye', style: eyeStyle(EYE_R_BOX, EYES_R, glyphs.r) })))))
```

The three `ffc-slot` boxes sit on top of one another. Only one is visible at a time; the pose name on the band decides which.

### B4. Draw the character

**What you see:** the pet breathes, blinks, sways, and changes her eyes.

**Concept you need first:** a picture can be a strip of frames side by side. The browser can show one frame by setting `background-size` and `background-position`. An animation is a list of steps; the browser moves between them on its own. A **keyframe** is one of those steps.

#### B4.1 The pictures as text

```js
// client.js:38-45 (the long picture text is cut here)
// The pictures are stored as text inside this file, not as separate files.
const SPRITE = 'data:image/webp;base64,…'     // normal pose, 2 frames
const THINKING = 'data:image/webp;base64,…'   // working pose, 1 frame
const ANALYZING = 'data:image/webp;base64,…'  // chin-on-hand pose, 2 frames
const EYES_L = 'data:image/png;base64,…'      // 26 eye frames
const EYES_R = 'data:image/png;base64,…'      // 26 eye frames
```

#### B4.2 The two-frame swap

```css
/* client.js:195-202 */
/* The normal drawing.
   `background-size: 200% 100%` means the picture is two frames wide:
   the left half is eyes open, the right half is eyes closed. */
.ffc-fish {
  position: absolute;
  inset: 8px; /* 8px from every edge */
  background-image: url("data:image/webp;base64,…");
  background-repeat: no-repeat;
  background-size: 200% 100%;
  background-position: 0% 50%;
  animation: ffc-breathe 5.4s ease-in-out infinite,
             ffc-blink 3.6s step-end infinite;
  …
}
```

#### B4.3 The blink

```css
/* client.js:235-240 */
/* `step-end` jumps between frames instead of blending them.
   The eyes are closed from 94% to 97% of a 3.6-second cycle. */
@keyframes ffc-blink {
  0%, 93%   { background-position-x: 0%; }
  94%, 97%  { background-position-x: 100%; }
  98%, 100% { background-position-x: 0%; }
}
```

#### B4.4 The breath

```css
/* client.js:227-230 */
/* Rise 2px and grow 1.2% at the middle of the cycle.
   `transform-origin: 50% 100%` anchors the growth at the bottom. */
@keyframes ffc-breathe {
  0%, 100% { transform: translateY(0) scale(1); }
  50%      { transform: translateY(-2px) scale(1.012); }
}
```

#### B4.5 The sway

```css
/* client.js:231-234 */
/* A tiny 3D tilt, like turning a photo a few degrees.
   `perspective` on the stage makes the tilt look like a photo turning,
   not like a flat picture being squeezed. */
@keyframes ffc-sway {
  0%, 100% { transform: rotateY(-2.6deg) rotateX(0.8deg) translateX(-1px) translateY(0); }
  50%      { transform: rotateY(2.6deg) rotateX(-0.5deg) translateX(1px) translateY(-1px); }
}
```

#### B4.6 The eyes

```js
// client.js:519
// The two eye frame numbers. Changing them redraws the patches.
const [glyphs, setGlyphs] = useState({ l: 0, r: 0 })

// client.js:47-49
// Where the two eye patches sit on the working drawing.
const EYE_L_BOX = { left: '36.875%', top: '27.1875%', width: '12.1875%', height: '11.5625%' }
const EYE_R_BOX = { left: '49.6875%', top: '26.875%', width: '12.8125%', height: '12.5%' }
const GLYPH_COLOURS = 26 // 26 eye frames per eye

// client.js:499-506
// One eye patch. The strip is 26 frames wide, so frame 0 is at 0%
// and frame 25 is at 100%.
const eyeStyle = (box, image, index) => ({
  left: box.left,
  top: box.top,
  width: box.width,
  height: box.height,
  backgroundImage: 'url(' + image + ')',
  backgroundPosition: (index / (GLYPH_COLOURS - 1) * 100) + '% 0%',
})
```

#### B4.7 When the computer asks for less motion

```css
/* client.js:249-252 */
/* If the computer's accessibility setting asks for less motion,
   the animations stop and the pet becomes a still picture. */
@media (prefers-reduced-motion: reduce) {
  .ffc-figure, .ffc-fish, .ffc-thinking, .ffc-analyzing, .ffc-ground { animation: none; }
  .ffc-slot { transition: none; }
}
```

### B5. Choose the pose

**What you see:** normal, chin-on-hand, or working with symbol eyes.

**Concept you need first:** a **state machine** is a set of named situations plus rules for moving between them. Here the situations are `idle`, `analyzing`, and `work`. The app marks the chat with labels such as `data-streaming` while text is still arriving. The code reads those labels instead of trying to understand the text.

#### B5.1 The two inputs

```js
// client.js:510-518
const [mode, setMode] = useState('idle') // the current pose name
const activeAt = useRef(0)               // the last time the chat changed

// `useSessions` is a hook: it reads live app data and redraws when the
// selected value changes. This selector answers "is any task running?"
const sessionRunning = props.useSessions((state) =>
  state.ids.some((id) => state.byId[id] !== undefined && state.byId[id].running === true))

// `usePanelInfo` is another hook. `activePanelId === null` means the
// conversation is the panel on screen.
const inConversation = props.usePanelInfo((info) => info.activePanelId === null)
```

#### B5.2 Read the marks

```js
// client.js:583-631 (trimmed)
useEffect(() => {
  let timer = 0
  let settle = 0

  const read = () => {
    timer = 0
    const now = Date.now()

    // The app marks the thinking row, and any part that is still
    // producing text, with `data-streaming`.
    const reasoning = document.querySelector(
      '[data-chat-group-part="reasoning"] [data-streaming], [data-chat-group-part="reasoning"][data-streaming]')
    const live = document.querySelector('[data-streaming]')

    // Remember the last moment something was alive.
    if (reasoning !== null || live !== null || sessionRunning) activeAt.current = now

    // Keep the working pose for 2.5 seconds after the last activity.
    // Without the wait, the pet would flash back to normal between
    // thinking and writing.
    const busy = sessionRunning || now - activeAt.current < 2500
    setMode(reasoning !== null ? 'analyzing' : busy ? 'work' : 'idle')

    // Check again in 1.4 seconds in case a change was missed.
    if (settle !== 0) window.clearTimeout(settle)
    settle = window.setTimeout(read, 1400)
  }

  // Wait 100 milliseconds after a change, so a burst costs one read.
  const schedule = () => {
    if (timer === 0) timer = window.setTimeout(read, 100)
  }

  // A watchdog reports page changes. Ignore changes inside the pet's
  // own area, or the pet would keep itself awake.
  const observer = new MutationObserver(list => {
    …
    if (el === null || el.closest('.ffc-band') !== null) continue
    …
  })
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['data-streaming', 'data-chat-group-part'],
  })

  read()
  return () => {
    observer.disconnect()
    if (timer !== 0) window.clearTimeout(timer)
    if (settle !== 0) window.clearTimeout(settle)
  }
}, [sessionRunning])
```

#### B5.3 The eye timer

```js
// client.js:634-643
// While the working pose is shown, replace both eye frame numbers
// every 200 milliseconds. 26 choices per eye means 676 pairs.
useEffect(() => {
  if (mode !== 'work') return undefined
  const id = window.setInterval(() => {
    setGlyphs(() => ({
      l: Math.floor(Math.random() * GLYPH_COLOURS),
      r: Math.floor(Math.random() * GLYPH_COLOURS),
    }))
  }, 200)
  return () => window.clearInterval(id)
}, [mode])
```

## Category C — The message line

This category reads what the app is doing and turns it into one line of text under the pet.

Three text helpers are used below, plus one function that asks for a banner:

- `baseName` takes the last part of a folder path (C5.1).
- `bossName` returns the owner's name (C5.2).
- `bossLine` puts the owner's name at the front of a sentence (C5.4).
- `banner` asks the computer side for a macOS banner (D3).

### C1. The queue's data

**What you see:** one line at a time, but several messages can be waiting.

**Concept you need first:** a **queue** is a list where the newest item is on top. The screen shows the top item. When the top is removed, the item under it appears. Without a queue, a second message would erase the first with no way back.

There are two kinds of line:

- **Sticky** — it belongs to a conversation, so it waits until that conversation is opened.
- **Transient** — it belongs to no conversation, so it leaves after 10 seconds.

#### C1.1 The line on screen

```js
// client.js:645
// `notice` is the line currently drawn. `null` means no line.
const [notice, setNotice] = useState(null)
```

#### C1.2 The waiting lines

```js
// client.js:648
// The waiting lines, oldest first. The last one is the one on screen.
const linesRef = useRef([])
```

#### C1.3 The bookkeeping boxes

```js
// client.js:649-661
// `Map` is a list of key/value pairs; `Set` is a list of unique names.
const prevRunRef = useRef(new Map())       // was each task running?
const pendingRef = useRef(new Map())       // 6-second finish timers
const runningFolderRef = useRef('')        // last known running folder
const cwdByIdRef = useRef(new Map())       // folder per conversation
const openIdsRef = useRef(new Set())       // conversations on screen
const knownIdsRef = useRef(new Set())      // conversations in the list
const announcedRef = useRef(new Set())     // requests already announced
const liveKeysRef = useRef(new Set())      // requests still waiting
const noticeSeqRef = useRef(0)             // identity number for the flash
```

Each ref has one job:

- `prevRunRef` compares “was running” with “is running” to notice a finish.
- `pendingRef` holds the 6-second timers, so a quick restart can cancel one.
- `runningFolderRef` remembers a folder when a task starts before its conversation is known.
- `cwdByIdRef` maps a conversation to its folder.
- `openIdsRef` knows which conversation is on screen.
- `knownIdsRef` knows which conversations the list still holds.
- `announcedRef` stops the same request from being announced twice.
- `liveKeysRef` knows which requests are still unanswered.
- `noticeSeqRef` gives every line a new identity number, so the flash restarts.

#### C1.4 A summary of the conversation list

```js
// client.js:662-670
// A short summary of the conversation list. The hook redraws only when
// this string changes.
const digest = props.useSessions((state) => state.ids.map((id) => {
  const rec = state.byId[id]
  // `retainedBy.mainView` is the app's count of the main view holding
  // this conversation. Above zero means it is the one on screen.
  const open = rec !== undefined && rec.retainedBy !== undefined
    && (rec.retainedBy.mainView || 0) > 0
  return id + '\t' + (rec !== undefined && rec.running ? '1' : '0')
    + '\t' + ((rec !== undefined && rec.cwd) || '')
    + '\t' + (open ? '1' : '0')
}).join('\n'))
```

The summary is a string, not a list of objects. The hook compares the old string with the new one; if they are the same, no redraw happens.

#### C1.5 A summary of waiting requests

```js
// client.js:672-683
// A short summary of requests that are still waiting.
const pendingDigest = props.useSessionStatus((statuses) => {
  const rows = []
  for (const [id, status] of statuses) {
    const pending = status !== undefined ? status.pendingInteraction : undefined
    if (pending === undefined) continue
    // An answered question publishes a read-only card. Skip it.
    if (pending.review !== undefined) continue
    rows.push(id + '\t' + pending.key)
  }
  return rows.join('\n')
})
```

`pendingInteraction` is a request that needs you: an approval, a question, or a plan review. A `review` is a read-only card for a question that was already answered, so it is not waiting.

### C2. Add, show, remove

**What you see:** a new line takes over; older task lines wait; a read line leaves.

**Concept you need first:** two lines are “the same thing” when they share an **identity**. The identity is the decision's key, or the kind plus the conversation id. When a new line has the same identity as an old one, the new one replaces it.

#### C2.1 The identity rule

```js
// client.js:687-691
// Two lines with the same identity replace each other.
function lineKey(line) {
  if (line.key !== undefined) return 'key:' + line.key
  if (line.sessionId !== undefined) return line.kind + ':' + line.sessionId
  return undefined
}
```

#### C2.2 Show the last waiting line

```js
// client.js:694-697
// The last waiting line is the one on screen.
function sync() {
  const lines = linesRef.current
  setNotice(lines.length === 0 ? null : lines[lines.length - 1])
}
```

#### C2.3 Add a line

```js
// client.js:703-723 (trimmed)
function show(next) {
  // Fill in the folder if the caller did not know it yet.
  const resolved = next.sessionId === undefined || next.folder !== undefined
    ? next
    : { ...next, folder: baseName(cwdByIdRef.current.get(next.sessionId) || runningFolderRef.current) || '当前工作区' }

  // Do not announce a conversation that is already on screen.
  if (resolved.sessionId !== undefined && openIdsRef.current.has(resolved.sessionId)) return

  // A line tied to a conversation is sticky, so it waits for that
  // conversation. A line with no conversation is transient.
  const line = {
    ...resolved,
    sticky: resolved.sessionId !== undefined,
    seq: (noticeSeqRef.current += 1),
  }

  // Keep the older waiting lines, but replace the same topic.
  const identity = lineKey(line)
  const kept = linesRef.current.filter((old) => old.sticky === true
    && (identity === undefined || lineKey(old) !== identity))
  kept.push(line)
  linesRef.current = kept
  sync()
}
```

`show` keeps only sticky lines. A transient line (the eye break, another plug-in's message) is dropped when a newer line arrives; that is why transient lines only replace each other.

#### C2.4 Remove lines

```js
// client.js:726-731
function drop(match) {
  const kept = linesRef.current.filter((line) => !match(line))
  if (kept.length === linesRef.current.length) return
  linesRef.current = kept
  sync()
}
```

`drop` takes a test. Every line that passes the test is removed. If the visible line is removed, the line under it appears.

### C3. Where lines come from

#### C3.1 A task finishes

```js
// client.js:777-838 (trimmed)
// A task that stops running has finished its turn.
useEffect(() => {
  // Turn the summary back into rows.
  const rows = digest.split('\n').filter((line) => line.length > 0).map((line) => {
    const parts = line.split('\t')
    return { id: parts[0], running: parts[1] === '1', cwd: parts[2] || '', open: parts[3] === '1' }
  })

  const prev = prevRunRef.current
  const next = new Map()
  const cwds = new Map()
  const open = new Set()
  const known = new Set()

  for (const row of rows) {
    known.add(row.id)
    if (row.open) open.add(row.id)
    if (row.cwd) cwds.set(row.id, row.cwd)
    if (row.running && row.cwd) runningFolderRef.current = row.cwd
    next.set(row.id, row.running)

    // A task that starts running again cancels its finish timer.
    if (row.running && pendingRef.current.has(row.id)) {
      window.clearTimeout(pendingRef.current.get(row.id))
      pendingRef.current.delete(row.id)
    }

    // True -> false means the task stopped running.
    if (prev.get(row.id) === true && row.running === false && !pendingRef.current.has(row.id)) {
      // `banner` is explained in D3; `settingsRef` in D2.1.
      banner()
      const timer = window.setTimeout(() => {
        pendingRef.current.delete(row.id)
        if (!settingsRef.current.notices) return
        const boss = bossName(settingsRef.current)
        show({
          kind: 'done',
          sessionId: row.id,
          folder: baseName(row.cwd) || '当前工作区',
          prefix: '“' + boss + '，',
          suffix: '里的任务弄完了”',
        })
      }, 6000) // wait 6 seconds before saying "finished"
      pendingRef.current.set(row.id, timer)
    }
  }

  prevRunRef.current = next
  cwdByIdRef.current = cwds
  openIdsRef.current = open

  const previousKnown = knownIdsRef.current
  knownIdsRef.current = known

  // Opening the conversation reads its line. A conversation that left
  // the list has nothing left to wait for.
  drop((line) => line.sessionId !== undefined
    && (open.has(line.sessionId)
      || (previousKnown.has(line.sessionId) && !known.has(line.sessionId))))

  // … the folder refresh for a late-arriving folder follows here.
}, [digest])
```

The 6-second wait exists because a task often hands off to another step. If the task starts running again within 6 seconds, the timer is cancelled and no “finished” line appears.

#### C3.2 A request waits

```js
// client.js:845-877 (trimmed)
// A request that is really waiting.
useEffect(() => {
  if (!settings.notices) {
    liveKeysRef.current = new Set()
    announcedRef.current = new Set()
    return
  }

  const rows = pendingDigest.split('\n').filter((line) => line.length > 0).map((line) => {
    const parts = line.split('\t')
    return { id: parts[0], key: parts.slice(1).join('\t') }
  })
  liveKeysRef.current = new Set(rows.map((row) => row.key))

  // `settings` is explained in D2; `banner` in D3.
  const boss = bossName(settings)
  const announced = new Set()
  for (const row of rows) {
    // Announce each request once.
    if (announcedRef.current.has(row.key)) {
      announced.add(row.key)
      continue
    }
    announced.add(row.key)
    show({
      kind: 'attention',
      prefix: '“' + boss + '，你瞅眼',
      sessionId: row.id,
      suffix: '里的任务”',
      key: row.key,
    })
    banner()
  }
  announcedRef.current = announced

  // An answered request loses its line.
  drop((line) => line.key !== undefined && !liveKeysRef.current.has(line.key))
}, [pendingDigest, settings.notices, settings.name])
```

#### C3.3 The eye break

```js
// client.js:881-896
// Twenty minutes of visible time with the conversation open.
useEffect(() => {
  if (!settings.eyeBreak || !inConversation || box === null) return undefined
  let active = 0
  let last = Date.now()
  const timer = window.setInterval(() => {
    const now = Date.now()
    // A gap over 5 seconds means the computer slept; do not count it.
    const gap = Math.min(now - last, 5000)
    last = now
    if (document.visibilityState !== 'visible') return
    active += gap
    if (active < 20 * 60 * 1000) return
    active = 0
    show({ kind: 'eye', text: bossLine('咱得休息一下了', settingsRef.current.name) })
  }, 1000)
  return () => window.clearInterval(timer)
}, [settings.eyeBreak, inConversation, box === null])
```

#### C3.4 Another plug-in speaks

```js
// client.js:755-761
// Other plug-ins can add a line through this global function.
useEffect(() => {
  window.__ffcSay = (payload) => {
    if (payload === null || typeof payload !== 'object') return
    show({ kind: String(payload.kind || 'attention'), text: bossLine(payload.text, settingsRef.current.name) })
  }
  return () => { delete window.__ffcSay }
}, [])
```

#### C3.5 A line that should expire

```js
// client.js:769-774
// A line with no conversation to wait for leaves on its own.
useEffect(() => {
  if (notice === null || notice.sticky === true) return undefined
  const seq = notice.seq
  const timer = window.setTimeout(() => drop((line) => line.seq === seq), NOTICE_MS)
  return () => window.clearTimeout(timer)
}, [notice])
```

`NOTICE_MS` is 10,000 milliseconds, or 10 seconds. The `seq` check makes sure the timer removes the line it was started for, not a newer one.

#### C3.6 A switch is turned off

```js
// client.js:899-907
// Turning a family off takes the lines it owns off the screen.
useEffect(() => {
  if (settings.eyeBreak) return
  drop((line) => line.kind === 'eye')
}, [settings.eyeBreak])

useEffect(() => {
  if (settings.notices) return
  drop((line) => line.kind === 'done' || line.kind === 'attention')
}, [settings.notices])
```

### C4. Draw and flash

**What you see:** a one-line bar under the pet. Green for a finished task, orange for something waiting. The outline flashes twice when a new line arrives.

#### C4.1 The line element

```js
// client.js:1035-1047
// `h` is the app's short name for "make an element".
// `className` is the element's style name.
h('div', {
  className: 'ffc-speech',
  // The kind drives the colour of the outline.
  'data-notice': notice === null ? undefined : notice.kind,
  // A new identity number makes the app create a new element, which
  // restarts the flash.
  key: notice === null ? 'idle' : 'line-' + notice.seq,
},
  // `role="status"` tells screen readers to announce the line.
  notice === null ? null
    : h('div', { className: 'ffc-task ffc-task-' + notice.kind, role: 'status' },
        h('div', { className: 'ffc-task-speech' },
          h('span', { className: 'ffc-task-text' },
            notice.folder === undefined
              ? notice.text
              : [notice.prefix,
                 h('span', { className: 'ffc-task-folder', key: 'f' }, notice.folder),
                 notice.suffix]))))
```

A line about a folder has three parts: the before-text, the folder, and the after-text. The folder gets its own colored piece.

#### C4.2 The colors and the flash

```css
/* client.js:256-268 */
/* The outline colour depends on the line's kind. */
.ffc-speech[data-notice="done"] {
  --ffc-notice: var(--dsw-alias-state-success-primary);
}
.ffc-speech[data-notice="attention"] {
  --ffc-notice: var(--dsw-alias-state-warn-primary);
}

/* Two 700-millisecond pulses.
   This rule sits inside `@media (prefers-reduced-motion: no-preference)`;
   when the computer asks for less motion, the outline stays lit instead. */
.ffc-speech[data-notice="done"],
.ffc-speech[data-notice="attention"] {
  animation: ffc-notice-blink 700ms ease-in-out 2;
}

@keyframes ffc-notice-blink {
  0%, 100% { border-color: var(--dsw-alias-border-l1); box-shadow: none; }
  50%      { border-color: var(--ffc-notice); box-shadow: 0 0 0 1px var(--ffc-notice); }
}
```

#### C4.3 Why the identity number matters

React reuses elements. If the new line had the same identity, React would keep the old element and only change its text. The flash animation would not restart, because the element was never replaced. Giving each line a new `key` forces a new element, so the animation plays again.

### C5. The text helpers

These small functions turn raw data into the words on the line.

#### C5.1 The folder name

```js
// client.js:331
// Take the last part of a folder path: /Users/me/work -> work.
const baseName = (value) => String(value || '').split(/[\\/]/).filter(Boolean).pop() || ''
```

#### C5.2 The owner's name

```js
// client.js:363
// The name the pet uses for its owner, or 老大 if the name is blank.
const bossName = (settings) => String(settings.name || '').trim() || DEFAULT_SETTINGS.name
```

#### C5.3 A safe search pattern

```js
// client.js:365
// Make a name safe to put inside a search pattern. Without this, a name
// containing a special character could change the pattern.
const escapeRegExp = (value) => String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
```

#### C5.4 The full line

```js
// client.js:368-375
// Put the owner's name at the front, and remove an old name if the text
// already starts with one.
const bossLine = (text, name) => {
  const boss = String(name || '').trim() || DEFAULT_SETTINGS.name
  const body = String(text || '').trim().replace(/^“|”$/g, '')
    .replace(new RegExp('^(?:' + escapeRegExp(boss) + '|' + DEFAULT_SETTINGS.name + ')[，,]?\\s*'), '')
  if (body.length === 0) return String(text || '')
  return '“' + boss + '，' + body + '”'
}
```

The `.replace(new RegExp(...), '')` part removes an opening such as “老大，” or “老大,” so the line does not say the name twice.

## Category D — Settings and the outside world

Categories A, B, and C happen inside the page. Category D crosses the boundary: it saves settings, and it sends a message to the computer side so a banner can appear outside the app window.

### D1. Save and load settings

**What you see:** the pet remembers your name and your two switches after you close and reopen the app.

**Concept you need first:** the page has a small storage notebook called `localStorage`. It keeps text, tied to the app. To save a group of values, the code turns them into JSON text; to read them back, it turns the text into values again.

#### D1.1 The key and the defaults

```js
// client.js:333-334
const SETTINGS_KEY = 'ffc.settings.v1'
const DEFAULT_SETTINGS = { name: '老大', eyeBreak: true, notices: true }
```

`SETTINGS_KEY` is the label on the notebook page. `DEFAULT_SETTINGS` is what the pet uses when there is nothing saved.

#### D1.2 Read the settings

```js
// client.js:337-353
function loadSettings() {
  try {
    // The storage notebook keeps text. Turn the text back into values.
    const raw = window.localStorage.getItem(SETTINGS_KEY)
    if (raw === null) return DEFAULT_SETTINGS
    const stored = JSON.parse(raw)
    if (stored === null || typeof stored !== 'object') return DEFAULT_SETTINGS
    return {
      name: typeof stored.name === 'string' && stored.name.trim().length > 0
        ? stored.name.trim()
        : DEFAULT_SETTINGS.name,
      // Only an explicit false turns a switch off.
      eyeBreak: stored.eyeBreak !== false,
      notices: stored.notices !== false,
    }
  } catch {
    // Storage can be denied; the session keeps the value in memory.
    return DEFAULT_SETTINGS
  }
}
```

#### D1.3 Write the settings

```js
// client.js:355-361
function saveSettings(next) {
  try {
    // JSON turns the values into text; the notebook keeps text.
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(next))
  } catch {}
}
```

### D2. The settings window

**What you see:** the gear next to the text box opens a small window in the middle of the screen. It has the owner's name and two on/off switches.

**Concept you need first:** a **modal** is a small window that sits in front of everything and blocks the rest until it closes. The name box is a **controlled input**: it shows the current value, and every keystroke reports the new value back. The code does not wait for a Save button; it saves on every change.

#### D2.1 The state and the update

```js
// client.js:511-529
const [settings, setSettings] = useState(loadSettings)
const [settingsOpen, setSettingsOpen] = useState(false)
const settingsRef = useRef(settings)

const updateSettings = (patch) => {
  setSettings((prev) => {
    const next = { ...prev, ...patch }
    saveSettings(next) // save on every change; no Save button
    return next
  })
}

// A copy for blocks that run later and must read the latest name.
useEffect(() => { settingsRef.current = settings }, [settings])
```

#### D2.2 Focus the name box

```js
// client.js:380-382
// Put the cursor in the name box when the window opens.
useEffect(() => {
  if (inputRef.current !== null) inputRef.current.focus()
}, [])
```

#### D2.3 Close on Escape

```js
// client.js:383-391
// Close on Escape. `capture` runs before the app's own handlers;
// `stopPropagation` stops the app from also handling the key.
useEffect(() => {
  const onKey = (event) => {
    if (event.key !== 'Escape') return
    event.preventDefault()
    event.stopPropagation()
    onClose()
  }
  window.addEventListener('keydown', onKey, true)
  return () => window.removeEventListener('keydown', onKey, true)
}, [onClose])
```

#### D2.4 The name box and the switches

```js
// client.js:404-436 (trimmed)
// `React.Fragment` is the app's grouping tool; it groups children
// without adding a box.
return h(React.Fragment, null,
  // The shaded area behind the window. Clicking it closes the window.
  h('div', { className: 'ffc-dim', onMouseDown: onClose }),
  h('div', { className: 'ffc-modal-wrap' },
    // `role="dialog"` tells screen readers this is a window;
    // `aria-label` is its spoken name.
    h('div', { className: 'ffc-modal', role: 'dialog', 'aria-label': '大肥鱼设置' },
      …
      h('input', {
        ref: inputRef,
        className: 'ffc-input',
        value: settings.name, // the box shows the current value
        maxLength: 12,        // limit to 12 characters
        // `onChange` runs on every keystroke.
        onChange: (event) => onChange({ name: event.target.value }),
      }),
      …
      row('护眼提醒', '连续使用 20 分钟后提醒休息', settings.eyeBreak,
        () => onChange({ eyeBreak: !settings.eyeBreak })),
      row('任务提示', '任务完成或需要你决定时提醒；离开窗口时弹系统通知', settings.notices,
        () => onChange({ notices: !settings.notices })),
      …)))
```

#### D2.5 The gear that opens it

```js
// client.js:1026-1034
// The gear opens the window by setting `settingsOpen` to true.
h('button', {
  type: 'button',
  className: 'ffc-gear',
  'aria-label': '设置',
  title: '设置',
  onClick: () => setSettingsOpen(true),
}, h('svg', { viewBox: '0 0 24 24', 'aria-hidden': true }, …))
```

### D3. The page asks for a banner

**What you see:** a Mac banner when a task finishes or something is waiting, and the app window is hidden or no longer the active window.

**Concept you need first:** this is the boundary from section 0.2. The page cannot start a program or ask the operating system for a notification. It can only send a message. The message goes to the computer-side part, which starts the tiny Mac app; the tiny app asks the operating system.

#### D3.1 The three gates

```js
// client.js:737-742
function banner() {
  // Gate 1: the task-notice switch is on.
  if (!settingsRef.current.notices) return

  // Gate 2: the window is hidden, or another window is active.
  // `visibilityState` answers "is the page visible?"
  // `hasFocus` answers "is this the active window?"
  if (document.visibilityState === 'visible' && document.hasFocus()) return

  // Gate 3: at most one banner every 3 seconds.
  const now = Date.now()
  if (now - lastBannerRef.current < 3000) return
```

#### D3.2 The message

```js
// client.js:743-751
  lastBannerRef.current = now

  // `fetch` sends a message. `new URL(...)` builds the address from the
  // app's own base address. The body is JSON text.
  fetch(new URL('api/fatfish/notify', document.baseURI), {
    method: 'POST',
    credentials: 'same-origin', // stay inside the app
    cache: 'no-store',          // do not reuse an old answer
    headers: { 'content-type': 'application/json' }, // the body is JSON text
    // `JSON.stringify` turns the values into JSON text.
    body: JSON.stringify({ text: bossName(settingsRef.current) + '，看眼大肥鱼！' }),
  }).catch(() => {
    // A banner is best-effort; the text box still carries the line.
  })
}
```

### D4. The computer side and the Mac app

This is the other side of the message.

#### D4.1 The address

The page sends its message to `/api/fatfish/notify`. The computer side registers that exact address.

##### D4.1.1 The JSON answer helper

```js
// index.js:16-23
const MAX_TEXT = 180 // the banner text cap

// Turn a value into a JSON answer with a status number.
function json(value, status = 200) {
  return new Response(JSON.stringify(value), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  })
}
```

`Response` is the answer object the computer side sends back. The status number is the computer's way of saying “worked” or “failed.”

##### D4.1.2 Clean the text

```js
// index.js:25-31
// Keep the banner text clean: replace control characters, collapse
// spaces, trim, and cap it at 180 characters.
function bannerText(value) {
  return String(value ?? '')
    .replace(/[\u0000-\u001f\u007f]/gu, ' ')
    .replace(/\s+/gu, ' ')
    .trim()
    .slice(0, MAX_TEXT)
}
```

##### D4.1.3 Register the address

```js
// index.js:33-51
export function apply(ctx) {
  // Register a message address on the app's computer side.
  ctx.connection.fetch.register({
    path: '/api/fatfish/notify', // the address
    methods: ['POST'],           // a message that carries a body
    requestBody: 'buffered',    // read the whole body first

    fetch: async (request) => {
      let payload
      try {
        payload = await request.json() // JSON text -> values
      } catch {
        return json({ ok: false, reason: 'bad-body' }, 400)
      }
      const text = bannerText(payload?.text)
      if (text === '') return json({ ok: false, reason: 'empty' }, 400)

      // `sendNotification` is the function in notify.mjs.
      const result = await sendNotification({ body: text })
      return json(result, result.ok ? 200 : 503)
    },
  })
}
```

#### D4.2 Install the tiny app

##### D4.2.1 The paths and version

```js
// notify.mjs:21-31
// `HERE` is this file's folder. `homedir()` is your home folder.
const HERE = dirname(fileURLToPath(import.meta.url))
const SUPPORT = join(homedir(), 'Library', 'Application Support', 'FatfishNotifier')
const PORTRAIT = join(HERE, 'pet-head.png')

// Bump this when the helper's files change, so an installed copy is replaced.
const BUNDLE_VERSION = '1'
export const NOTIFICATION_TITLE = '大肥鱼'

// One install per folder, so two messages cannot install at the same time.
const installTasks = new Map()
```

##### D4.2.2 Copy and sign

```js
// notify.mjs:33-48 (trimmed)
function install(support) {
  const app = join(support, 'FatfishNotifier.app')
  mkdirSync(join(app, 'Contents', 'MacOS'), { recursive: true })
  mkdirSync(join(app, 'Contents', 'Resources'), { recursive: true })

  // Copy the program, the icon, and the name card into place.
  const executable = join(app, 'Contents', 'MacOS', 'FatfishNotifier')
  copyFileSync(join(HERE, 'bin', 'FatfishNotifier'), executable)
  chmodSync(executable, 0o755) // make the file runnable
  // The icon and the name card are what make it a real app to macOS.
  copyFileSync(join(HERE, 'appicon.icns'), join(app, 'Contents', 'Resources', 'appicon.icns'))
  writeFileSync(join(app, 'Contents', 'Info.plist'), readFileSync(join(HERE, 'Info.plist')))

  // macOS refuses notification permission to an unsigned app.
  // `codesign` attaches a self-made name tag after the files are in place.
  // `spawnSync` runs a command and waits for it to finish.
  const signed = spawnSync('codesign', ['--force', '--sign', '-', app], { encoding: 'utf8' })
  if (signed.status !== 0) { // 0 means success
    // `throw` stops with an error; the caller catches it and reports a
    // silent failure.
    throw new Error('notifier bundle could not be signed: ' + (signed.stderr || '').trim())
  }
  writeFileSync(join(support, 'installed-version'), BUNDLE_VERSION)
}
```

##### D4.2.3 Install once per version

```js
// notify.mjs:51-69
export function ensureNotifier(supportDir = SUPPORT) {
  // Already installing? Hand back the same task.
  const running = installTasks.get(supportDir)
  if (running !== undefined) return running

  // `async` means the work finishes later; `await` in the caller waits.
  const task = (async () => {
    const app = join(supportDir, 'FatfishNotifier.app')
    const stamp = join(supportDir, 'installed-version')

    // The stamp and the app both exist and the stamp is current: done.
    if (existsSync(stamp) && existsSync(app)) {
      try {
        if (readFileSync(stamp, 'utf8').trim() === BUNDLE_VERSION) return
      } catch {
        /* fall through and reinstall */
      }
    }

    install(supportDir) // missing or old: copy and sign
  })()

  installTasks.set(supportDir, task)
  // If it fails, forget the task so a later message can try again.
  task.catch(() => { installTasks.delete(supportDir) })
  return task
}
```

The tiny app is installed once per `BUNDLE_VERSION` into `~/Library/Application Support/FatfishNotifier`. It is not in the app's own folder because the app's folder may be read-only or replaced on update.

#### D4.3 Start the tiny app

```js
// notify.mjs:79-102 (trimmed)
export async function sendNotification(message, options = {}) {
  // Only macOS has this notification helper.
  if (process.platform !== 'darwin') return { ok: false, reason: 'unsupported' }

  const body = String(message?.body ?? '').trim()
  if (body === '') return { ok: false, reason: 'empty' }

  const support = options.supportDir ?? SUPPORT
  try {
    await ensureNotifier(support) // install once per version
  } catch (error) {
    return { ok: false, reason: 'notifier-unavailable: ' + String(error?.message ?? error) }
  }

  // `spawn` starts a separate process. The arguments are title, body,
  // and the picture path.
  const args = [String(message?.title ?? NOTIFICATION_TITLE), body, existsSync(PORTRAIT) ? PORTRAIT : '']
  const child = spawn(join(support, 'FatfishNotifier.app', 'Contents', 'MacOS', 'FatfishNotifier'), args, {
    detached: true, // do not tie the child's life to the host
    stdio: 'ignore', // no output pipes
  })

  // Wait only for the start, so a broken install cannot crash the host.
  const started = await new Promise((resolve) => {
    child.once('spawn', () => resolve(true))
    child.once('error', () => resolve(false))
  })
  child.unref() // let the host exit without waiting for the child
  return started ? { ok: true } : { ok: false, reason: 'spawn-failed' }
}
```

`process` here means a separate running program with its own memory. The tiny app is a different process from the app.

#### D4.4 The Mac app asks permission

```swift
// main.swift:19-42
func post() {
    // `UNMutableNotificationContent` is the banner's content.
    let content = UNMutableNotificationContent()
    content.title = title
    content.body = body
    content.sound = .default

    // Attach the pet's head picture to the banner.
    if !imagePath.isEmpty {
        // `UNNotificationAttachment` is the picture attached to the banner.
        if let attachment = try? UNNotificationAttachment(
            identifier: "pet",
            url: URL(fileURLWithPath: imagePath),
            options: nil
        ) {
            content.attachments = [attachment]
        }
    }

    // `trigger: nil` means "show it now".
    let request = UNNotificationRequest(
        identifier: UUID().uuidString,
        content: content,
        trigger: nil
    )
    centre.add(request) { _ in
        // Give the notification office a moment, then leave.
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.6) { exit(0) }
    }
}
```

```swift
// main.swift:44-59
// Ask the operating system whether this app is allowed to notify.
centre.getNotificationSettings { settings in
    switch settings.authorizationStatus {
    case .authorized, .provisional:
        post()
    case .notDetermined:
        // First time: show the system's permission prompt.
        centre.requestAuthorization(options: [.alert, .sound]) { granted, _ in
            if granted {
                post()
            } else {
                exit(3)
            }
        }
    default:
        exit(3)
    }
}

// Keep the helper alive while the operating system answers.
RunLoop.main.run()
```

`UNUserNotificationCenter` is the operating system's notification office. The permission is tied to the app's identity: its display name is 大肥鱼, and its bundle id (the name the operating system uses for the app) is `local.fatfish.notifier`. That is why the banner says “大肥鱼” instead of “DeepSeek Harness.”

## Category E — Plumbing

This category is how the file gets loaded and plugged into the app.

### E1. The loader call

```js
// client.js:14-16
// The app loads browser files by name. That name is the package name —
// the name in the plug-in's package.json, its name card.
window.__ModuleLoader__.load({
  id: '@local/fatfish-sidebar-pet',
  factory(require) {
```

The `factory` function is the app's way of asking the file to build its plug-in. `require` asks the app for tools, such as the screen builder.

### E2. The returned plug-in

```js
// client.js:1055-1069
// The file returns a plug-in object.
// `inject` waits for the app's reserved-spot system.
// `apply` is the function the app calls to start the plug-in.
return {
  inject: ['slots'],
  apply(ctx) {
    // Put the "draw nothing" function into the New Session socket.
    ctx.slots.inject('sidebar.session.action', () => ctx.slots.register({
      name: 'sidebar.session.action',
      id: 'fatfish-no-new-session',
    }, NoNewSession))

    // Put the pet into the socket that covers the whole window.
    ctx.slots.inject('shell.overlay', () => ctx.slots.register({
      name: 'shell.overlay',
      id: 'fatfish-sidebar-pet',
      order: 5,
    }, Pet))
  },
}
```

`ctx` is the toolbox the app hands to the plug-in. `ctx.slots` is the socket system. The two `register` calls are the entire connection between this file and the app's screen.

## The whole tree

```
client.js
├─ 0. Concepts the reader needs
│  ├─ 0.1 The app, the window, the page
│  ├─ 0.2 The page and the computer side
│  ├─ 0.3 React, slots, stores, style rules
│  └─ 0.4 The words used in the code
├─ A. Screen surgery
│  ├─ A1. Remove New Session
│  │  ├─ A1.1 NoNewSession
│  │  ├─ A1.2 The registration
│  │  └─ A1.3 The empty-row rule
│  ├─ A2. Hide the icons and the gear
│  │  ├─ A2.1 The menu icons
│  │  └─ A2.2 The settings gear
│  ├─ A3. Hide or keep the brand row
│  │  ├─ A3.1 The macOS rule
│  │  └─ A3.2 The other-system rule
│  ├─ A4. Move the menu buttons
│  │  ├─ A4.1 The refs
│  │  ├─ A4.2 Find, move, restore
│  │  └─ A4.3 The dock style
│  └─ A5. Move the fold button
│     ├─ A5.1 Find, move, restore
│     └─ A5.2 The no-drag rule
├─ B. Space and art
│  ├─ B1. Measure the column
│  │  ├─ B1.1 columnRoot
│  │  ├─ B1.2 The guards
│  │  ├─ B1.3 The size
│  │  ├─ B1.4 The height
│  │  ├─ B1.5 The natural top
│  │  ├─ B1.6 The style variables
│  │  └─ B1.7 The returned box
│  ├─ B2. Reserve the gap
│  │  ├─ B2.1 The margin rule
│  │  ├─ B2.2 The pinned band
│  │  ├─ B2.3 The watchers
│  │  └─ B2.4 The two helpers
│  ├─ B3. Draw the frame
│  │  ├─ B3.1 The constants
│  │  ├─ B3.2 The frame rule
│  │  ├─ B3.3 The figure
│  │  ├─ B3.4 The corner accents
│  │  └─ B3.5 The three layers
│  ├─ B4. Draw the character
│  │  ├─ B4.1 The picture data
│  │  ├─ B4.2 The two-frame swap
│  │  ├─ B4.3 The blink
│  │  ├─ B4.4 The breath
│  │  ├─ B4.5 The sway
│  │  ├─ B4.6 The eyes
│  │  └─ B4.7 Less motion
│  └─ B5. Choose the pose
│     ├─ B5.1 The two inputs
│     ├─ B5.2 Read the marks
│     └─ B5.3 The eye timer
├─ C. The message line
│  ├─ C1. The queue's data
│  │  ├─ C1.1 notice
│  │  ├─ C1.2 linesRef
│  │  ├─ C1.3 The bookkeeping refs
│  │  ├─ C1.4 digest
│  │  └─ C1.5 pendingDigest
│  ├─ C2. Add, show, remove
│  │  ├─ C2.1 lineKey
│  │  ├─ C2.2 sync
│  │  ├─ C2.3 show
│  │  └─ C2.4 drop
│  ├─ C3. Where lines come from
│  │  ├─ C3.1 A task finishes
│  │  ├─ C3.2 A request waits
│  │  ├─ C3.3 The eye break
│  │  ├─ C3.4 Another plug-in
│  │  ├─ C3.5 Expiry
│  │  └─ C3.6 A switch is off
│  ├─ C4. Draw and flash
│  │  ├─ C4.1 The line element
│  │  ├─ C4.2 The colors
│  │  └─ C4.3 The identity number
│  └─ C5. The text helpers
│     ├─ C5.1 baseName
│     ├─ C5.2 bossName
│     ├─ C5.3 escapeRegExp
│     └─ C5.4 bossLine
├─ D. Settings and the outside world
│  ├─ D1. Save and load
│  │  ├─ D1.1 The key and defaults
│  │  ├─ D1.2 loadSettings
│  │  └─ D1.3 saveSettings
│  ├─ D2. The settings window
│  │  ├─ D2.1 The state and update
│  │  ├─ D2.2 Focus
│  │  ├─ D2.3 Escape
│  │  ├─ D2.4 The name box and switches
│  │  └─ D2.5 The gear
│  ├─ D3. The page asks for a banner
│  │  ├─ D3.1 The gates
│  │  └─ D3.2 The message
│  └─ D4. The computer side
│     ├─ D4.1 The address
│     │  ├─ D4.1.1 The JSON answer
│     │  ├─ D4.1.2 Clean the text
│     │  └─ D4.1.3 Register the address
│     ├─ D4.2 Install the tiny app
│     │  ├─ D4.2.1 The paths and version
│     │  ├─ D4.2.2 Copy and sign
│     │  └─ D4.2.3 Once per version
│     ├─ D4.3 Start the tiny app
│     └─ D4.4 The Mac app
└─ E. Plumbing
   ├─ E1. The loader call
   └─ E2. The returned plug-in
```

## Concepts this guide had to add

The code is full of ideas that are not obvious from the words. This is where each one was explained.

| Missing concept | Where it was filled |
|---|---|
| The app is a program with a window, and the window is a page | 0.1 |
| The page is a tree of boxes | 0.1 |
| The page cannot start programs or ask for notifications | 0.2 |
| There is a second part on the computer that can | 0.2 |
| A third, tiny app owns the notification permission | 0.2 |
| React builds the boxes and redraws changed ones | 0.3 |
| A slot is a labeled socket | 0.3 |
| A slot can replace content, not only add to it | A1 |
| A store is live app data plus a subscription | 0.3 |
| A style rule is a dress code for boxes | 0.3 |
| State, ref, effect, hook | 0.4 |
| JavaScript shortcuts: async/await, promises, map/filter, spread, `?.`, import/export | 0.4 |
| The whole pet area is one component, `Pet` | Category B |
| Element, attribute, selector | 0.4 |
| The page can change while the code runs; a watchdog reports it | B2.3, B5.2 |
| A picture can hold several frames side by side | B4.2 |
| An animation is a list of steps called keyframes | B4.3–B4.5 |
| A queue keeps older messages instead of erasing them | C1 |
| `localStorage` is a small text notebook | D1 |
| A modal is a window that blocks the rest of the screen | D2 |
| A screen reader reads the screen aloud | 0.4, D2.4 |
| `fetch` sends a message to the computer side | D3.2 |
| The computer side registers an address and reads JSON | D4.1 |
| Starting a separate program is called a process | D4.3 |
| Permission and code signing are how macOS trusts the tiny app | D4.2, D4.4 |

## Reading order

1. Read 0.1–0.4 once. They are the ground.
2. Read A to see how the plug-in changes what already exists.
3. Read B to see how it measures and draws.
4. Read C to see how it turns app data into a message.
5. Read D to see how it saves settings and reaches outside the page.
6. Read E to see how the file is loaded.

The code blocks are excerpts. The line numbers at the top of each block are the place to look in the full file.



