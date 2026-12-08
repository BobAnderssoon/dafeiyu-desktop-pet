# client.js explained

`client.js` is the part of 大肥鱼 that runs inside the app window. It does four jobs:

1. removes and moves a few things in the left menu (the sidebar);
2. reserves space and draws the pet;
3. shows one line of speech under the pet;
4. opens the pet's settings and asks for a Mac notification when you are away.

The file is 1,070 lines. Five of those lines are picture data — the pictures written as text — about 77 are comments, and 56 are blank, so the code itself is about 930 lines. The line links in this file look like `L460` and open [client.js](../fatfish-sidebar-pet/client.js) at that line.

For the same material with the code and notes inline, see [client-annotated.md](client-annotated.md).

## Words used in this file

These words appear often. Each is explained once here, then used normally.

| Word | What it means here |
|---|---|
| **element** | One piece of the screen, such as a button, a row, or a box. The window is a tree of these. |
| **style rule** | A rule that says how an element looks, or that it is hidden. The file keeps its rules in one block of text, `L51-329`. |
| **component** | A function that returns a piece of screen. The app calls it again when its values change. `Pet` is one. |
| **state** | A value a component remembers; changing it makes the screen redraw (draw again with the new values). |
| **ref** | A box that remembers a value across redraws, but does not make the screen redraw. |
| **effect** | A block that runs after the screen is drawn. It can return a cleanup (code that undoes the work) that runs when the part is removed or its inputs change. |
| **hook** | A function the app supplies that lets a component read live data or remember values. `useSessions` is one. |
| **selector** | A small function passed to a hook. It picks the part of the data the component cares about. |
| **render** | Produce the screen from the current values. |
| **handler** | A function attached to something that happens, such as a click or a key press. |
| **watchdog** | A browser feature that calls a function when the page changes, or when an element changes size. |
| **reserved spot** | A named place in the app's screen where a plug-in may put something. |
| **registration** | The act of putting a component into a reserved spot. |
| **picture data** | A picture stored as text inside the file, so no separate picture request is needed. |
| **API call** | A message from this file to another program. Here it is a message to the computer-side half. |
| **JSON** | A text format for labeled data, like `{ "name": "大肥鱼" }`. |
| **style variable** | A named value that style rules can read. The file writes `--ffc-band` and four others. |

## How the file is organized

Top to bottom:

- fixed numbers for sizes and timings — `L22-49`
- style rules — `L51-329`
- small helpers — `L331-375`
- the settings window — `L377-436`
- measuring helpers — `L438-506`
- the pet — `L508-1048`
- the two registrations — `L1051-1069`

The sections below follow what you see, not the file order.

## 1. Removing New Session

**What you see:** the New Session button and its empty row are gone.

**The code pieces:**

- **Function `NoNewSession`** ([L1051-1053](../fatfish-sidebar-pet/client.js#L1051-L1053)): it returns `null`, which means “draw nothing.” The app always asks the reserved spot for content, so returning nothing is how the plugin removes the button.
- **Registration** ([L1058-1061](../fatfish-sidebar-pet/client.js#L1058-L1061)): it connects that function to the app's reserved spot for the New Session button.
- **Style rule** ([L57](../fatfish-sidebar-pet/client.js#L57)): it hides the row that held the button. Removing the content leaves the row's inner space and background, so the empty row must be hidden separately.
- **Finding the row** ([L57](../fatfish-sidebar-pet/client.js#L57)): the rule says “a row that contains this spot.” That is how it finds the row without needing a name for it.

**How they fit together:** the app asks for content → the plugin returns nothing → the row is empty → the style rule hides the row.

## 2. Hiding the small icons, the gear, and the brand row

**What you see:** the menu rows keep their words but lose their little pictures. The Settings row keeps its word but loses the gear. On a Mac, the top brand row is removed.

**The code pieces:**

- **Style rule for menu icons** ([L70-71](../fatfish-sidebar-pet/client.js#L70-L71)): hides the small picture inside each menu button. It matches a small box marked as decoration, so the words are left alone.
- **Style rule for the gear** ([L72](../fatfish-sidebar-pet/client.js#L72)): hides only the gear picture. The row still works if you click the word.
- **Style rules for the brand row** ([L78-83](../fatfish-sidebar-pet/client.js#L78-L83)): on a Mac, remove the whole row; on other systems, hide only the logo. The rule is careful not to remove the row that holds the fold button when the sidebar is the narrow icon strip.

**Why this way:** these are all style rules, so no code has to run, and the app's own click behavior is untouched.

## 3. Moving the three menu buttons under the pet

**What you see:** the row with Plugins, Automation tasks, and More moves below the pet. It becomes three equal buttons.

**The code pieces:**

- **Refs `navRef` and `homeRef`** ([L909-910](../fatfish-sidebar-pet/client.js#L909-L910)): they remember the row and the place it came from. The second one is needed so the row can be put back exactly where it was. “The place it came from” is the element that held the row before the move.
- **Effect** ([L914-940](../fatfish-sidebar-pet/client.js#L914-L940)): it finds the row, stores it, and moves it into the pet's button box.
- **Search** ([L917-925](../fatfish-sidebar-pet/client.js#L917-L925)): `querySelector` searches the page for the row. The first choice checks whether the row is already in the pet's box.
- **Move** ([L930-932](../fatfish-sidebar-pet/client.js#L930-L932)): `appendChild` moves the same element. It does not make a copy, so the app's click handlers keep working.
- **Retry timers** ([L938](../fatfish-sidebar-pet/client.js#L938)): the app may draw the row after the plugin first looks, so the move is tried again at 80, 250, 700, and 1500 milliseconds.
- **Cleanup** ([L943-949](../fatfish-sidebar-pet/client.js#L943-L949)): if the pet is removed, the row goes back to the place it came from.
- **Style rules** ([L123-167](../fatfish-sidebar-pet/client.js#L123-L167)): they make the row full width, split it into three equal parts, and turn the selected one blue.

**How they fit together:** find the row once → move it while the pet is shown → move it back when the pet is hidden.

## 4. Moving the fold button

**What you see:** the button that folds the sidebar moves to the pet's top-left corner.

**The code pieces:**

- **Refs `toggleRef` and `toggleHome`** ([L951-952](../fatfish-sidebar-pet/client.js#L951-L952)): they remember the button and the place it came from.
- **Effect** ([L955-979](../fatfish-sidebar-pet/client.js#L955-L979)): it finds the button by its `data-sidebar-toggle` label, moves it into the pet's corner, and puts it back when the pet is hidden.
- **Cleanup** ([L981-987](../fatfish-sidebar-pet/client.js#L981-L987)): the same restore when the plugin is removed.
- **Style rule** ([L171](../fatfish-sidebar-pet/client.js#L171)): it says “do not treat this part as a window-drag area.” Without it, clicking the button would drag the window instead of folding the sidebar.

**How they fit together:** the same find, move, and restore pattern as the menu buttons.

## 5. Reserving the space

**What you see:** the menu starts lower, and the pet sits in the gap.

This is the most important invisible part. The pet is not part of the menu's normal arrangement; it is drawn on top. The space is made by adding a top gap to the menu.

**The code pieces:**

- **Function `columnRoot`** ([L451-458](../fatfish-sidebar-pet/client.js#L451-L458)): it walks up from the marker `data-sidebar-scrollport` to the left column.
- **Function `measure`** ([L460-497](../fatfish-sidebar-pet/client.js#L460-L497)): it does the math.
  - **Guards** ([L461-465](../fatfish-sidebar-pet/client.js#L461-L465)): stop if the window is short, the sidebar is folded, the column is a drawer (on a narrow window the menu slides over the conversation), or the column is too narrow.
  - **Measure the column** ([L466](../fatfish-sidebar-pet/client.js#L466)): `getBoundingClientRect` returns the column's position and size.
  - **Pick the pet size** ([L473-474](../fatfish-sidebar-pet/client.js#L473-L474)): the pet is square, at most 310 pixels, smaller on a short window or a narrow column.
  - **Side gap** ([L476](../fatfish-sidebar-pet/client.js#L476)): the left and right gap, so the pet is centered.
  - **Total height** ([L479](../fatfish-sidebar-pet/client.js#L479)): top gap + pet + 12 + 46 + 48. The 12 is the gap under the pet, the 46 holds the 38-pixel text box and an 8-pixel gap, and the 48 is the button row.
  - **Natural top** ([L480-482](../fatfish-sidebar-pet/client.js#L480-L482)): the menu's top before the old gap is counted.
  - **New gap** ([L483](../fatfish-sidebar-pet/client.js#L483)): where the menu must start. It subtracts the old gap so the gap does not grow every time.
  - **Write the numbers** ([L484-489](../fatfish-sidebar-pet/client.js#L484-L489)): the five style variables that the style rules read.
  - **Return the box** ([L490-496](../fatfish-sidebar-pet/client.js#L490-L496)): where to paint the pet.
- **Function `same`** ([L438-441](../fatfish-sidebar-pet/client.js#L438-L441)): it avoids a redraw when the numbers did not change.
- **Function `resetVars`** ([L443-449](../fatfish-sidebar-pet/client.js#L443-L449)): it clears the numbers when the pet is hidden, so the menu closes up.
- **Effect** ([L531-577](../fatfish-sidebar-pet/client.js#L531-L577)): it runs the measurement and sets up the watchdogs.
  - **`apply`** ([L535-539](../fatfish-sidebar-pet/client.js#L535-L539)): measures, clears if needed, and stores the box.
  - **`rebind`** ([L541-549](../fatfish-sidebar-pet/client.js#L541-L549)): watches the column's size.
  - **`schedule`** ([L551-557](../fatfish-sidebar-pet/client.js#L551-L557)): waits for the next screen refresh and measures once. This groups a burst of changes into one measurement.
  - **Page watchdog** ([L559-565](../fatfish-sidebar-pet/client.js#L559-L565)): watches for the three marks that mean the sidebar moved or changed.
  - **Window resize and retries** ([L566-568](../fatfish-sidebar-pet/client.js#L566-L568)): re-measures when the window changes size and after the app finishes drawing.
  - **Cleanup** ([L570-576](../fatfish-sidebar-pet/client.js#L570-L576)): stops all watches when the pet is removed.
- **Style rules** ([L52-54](../fatfish-sidebar-pet/client.js#L52-L54), [L61-63](../fatfish-sidebar-pet/client.js#L61-L63)): the defaults and the top gap on the menu.
- **`bandStyle`** ([L989-996](../fatfish-sidebar-pet/client.js#L989-L996)): pins the drawing area to the measured box.

**Why each is needed:**

- Without the gap, the pet would cover the menu.
- The subtraction at `L483` is needed because the menu already has the old gap; without it, the gap would grow on every measurement.
- The watchdogs are needed because the column changes size, the sidebar folds, and the app redraws at unpredictable times.
- The “wait for the next screen refresh” step is needed because ten changes in a row should cost one measurement, not ten.

**How they fit together:** measure → write numbers → style rules push the menu down → the pet is painted in the gap.

## 6. The pet picture

**What you see:** three drawings. She breathes, blinks, and sways. While she is working, her eyes change.

**The code pieces:**

- **Constants** ([L22-36](../fatfish-sidebar-pet/client.js#L22-L36)): sizes and timings, such as the 310-pixel pet, the 48-pixel button row, and the 10-second line life.
- **Picture data** ([L38-45](../fatfish-sidebar-pet/client.js#L38-L45)): the pictures written as text. The normal and chin-on-hand drawings each hold two pictures side by side, eyes open and eyes closed.
- **Eye boxes** ([L47-49](../fatfish-sidebar-pet/client.js#L47-L49)): where the two eye patches sit on the working drawing.
- **Style rules** ([L85-122](../fatfish-sidebar-pet/client.js#L85-L122)): place the frame and the drawing area.
- **Pose rules** ([L195-225](../fatfish-sidebar-pet/client.js#L195-L225)): the three drawings and the eye patches.
- **Animation steps** ([L227-241](../fatfish-sidebar-pet/client.js#L227-L241)): the breathe, the sway, and the blink.
- **Less-motion rule** ([L249-252](../fatfish-sidebar-pet/client.js#L249-L252)): if the computer asks for less motion, all the animations stop.
- **Function `eyeStyle`** ([L499-506](../fatfish-sidebar-pet/client.js#L499-L506)): picks one of the 26 eye frames and positions it.
- **The render** ([L1014-1023](../fatfish-sidebar-pet/client.js#L1014-L1023)): stacks the three drawings in the frame and puts the two eye patches on the working drawing.
- **Pose name** ([L1008](../fatfish-sidebar-pet/client.js#L1008)): the drawing area is marked with the current pose name, and a style rule shows the matching drawing.
- **Eye timer** ([L634-643](../fatfish-sidebar-pet/client.js#L634-L643)): every 200 milliseconds while working, both eye numbers are replaced with random ones.

**Why each is needed:**

- Three drawings are stacked so the app can fade between them without loading anything new.
- The eye patches are separate so 26 symbols can be combined without drawing 26 whole pets.
- The animations are style rules, so the browser does the work every frame without running code.

**How they fit together:** stack the drawings → show one by pose name → style rules animate it → the eye timer changes the eye frames.

## 7. Choosing the pose

**What you see:** normal, chin-on-hand, or working with symbol eyes.

**The code pieces:**

- **Hook `sessionRunning`** ([L515-517](../fatfish-sidebar-pet/client.js#L515-L517)): true if any task is running.
- **Hook `inConversation`** ([L518](../fatfish-sidebar-pet/client.js#L518)): true if the conversation is the thing on screen. The eye-break timer uses it.
- **Ref `activeAt`** ([L514](../fatfish-sidebar-pet/client.js#L514)): the last time the chat changed.
- **State `mode`** ([L510](../fatfish-sidebar-pet/client.js#L510)): the current pose name.
- **Effect** ([L583-631](../fatfish-sidebar-pet/client.js#L583-L631)): it reads the app's marks and sets the pose.
  - **`read`** ([L586-597](../fatfish-sidebar-pet/client.js#L586-L597)): looks for the thinking row and for any part that is still producing text, then picks `analyzing`, `work`, or `idle`.
  - **The 2.5-second hold** ([L592-594](../fatfish-sidebar-pet/client.js#L592-L594)): keeps the working pose for 2.5 seconds after the last change. Without it, the pet would flash back to normal between thinking and writing.
  - **The 1.4-second recheck** ([L595-596](../fatfish-sidebar-pet/client.js#L595-L596)): a backup in case a change is missed.
  - **The page watchdog** ([L602-624](../fatfish-sidebar-pet/client.js#L602-L624)): runs `read` when the chat changes.
  - **Ignore the pet's own area** ([L607](../fatfish-sidebar-pet/client.js#L607)): changes inside the pet must not count as chat changes, or the pet would keep itself awake.

**How they fit together:** the app marks text that is still arriving with `data-streaming` → the code searches for that mark → it chooses the pose → the matching drawing is shown.

## 8. The text box

**What you see:** one line under the pet. A newer line takes over; older task lines wait and come back. Green means a finished task; orange means something is waiting; a flash shows that the line is new.

**The code pieces:**

- **State `notice`** ([L645](../fatfish-sidebar-pet/client.js#L645)): the line currently on screen.
- **Ref `linesRef`** ([L648](../fatfish-sidebar-pet/client.js#L648)): the waiting lines, oldest first. The last one is the one on screen.
- **Other refs** ([L649-661](../fatfish-sidebar-pet/client.js#L649-L661)): they remember which tasks were running, which line is waiting to appear, which folder belongs to which conversation, which conversation is on screen, and which request has already been announced.
- **Selector `digest`** ([L662-670](../fatfish-sidebar-pet/client.js#L662-L670)): a short summary of the conversation list — id, running, folder, on-screen.
- **Selector `pendingDigest`** ([L672-683](../fatfish-sidebar-pet/client.js#L672-L683)): a short summary of waiting requests. It skips a question that has already been answered.
- **Function `lineKey`** ([L687-691](../fatfish-sidebar-pet/client.js#L687-L691)): decides when two lines are “the same thing,” so the newer replaces the older.
- **Function `sync`** ([L694-697](../fatfish-sidebar-pet/client.js#L694-L697)): puts the last waiting line on screen.
- **Function `show`** ([L703-723](../fatfish-sidebar-pet/client.js#L703-L723)): adds a line. It refuses to add one for the conversation already on screen, and it drops short-lived lines and same-topic lines.
- **Function `drop`** ([L726-731](../fatfish-sidebar-pet/client.js#L726-L731)): removes the lines that match a test, then shows the next one.
- **Finish block** ([L777-838](../fatfish-sidebar-pet/client.js#L777-L838)): sees a task go from running to not running. It waits 6 seconds, then adds “老大，{folder}里的任务弄完了.” The wait lets a quick follow-up start before the pet says the task is done.
- **Waiting block** ([L845-877](../fatfish-sidebar-pet/client.js#L845-L877)): adds the orange “老大，你瞅眼{folder}里的任务” for a new request, and removes it when the request is answered.
- **Eye-break block** ([L881-896](../fatfish-sidebar-pet/client.js#L881-L896)): adds “老大，咱得休息一下了” after 20 minutes of visible time with the conversation open.
- **Other-plug-in block** ([L755-761](../fatfish-sidebar-pet/client.js#L755-L761)): lets another plug-in add a line through `window.__ffcSay`.
- **Expiry block** ([L769-774](../fatfish-sidebar-pet/client.js#L769-L774)): removes a line that is not tied to a conversation after 10 seconds.
- **Function `bossLine`** ([L368-375](../fatfish-sidebar-pet/client.js#L368-L375)): puts the owner's name at the front and removes an old name if the text already starts with one.
- **Function `baseName`** ([L331](../fatfish-sidebar-pet/client.js#L331)): takes the last part of a folder path.
- **The render** ([L1035-1047](../fatfish-sidebar-pet/client.js#L1035-L1047)): draws the line and puts the folder in its own colored piece.
- **Flash rules** ([L256-268](../fatfish-sidebar-pet/client.js#L256-L268)): two 700-millisecond pulses in green or orange.
- **New identity** ([L1036-1038](../fatfish-sidebar-pet/client.js#L1036-L1038)): each line gets a new identity number (`key`). Without it, the app would reuse the old element and the flash would not replay.

**Why each is needed:**

- One line fits, so a list is needed. Without it, a second message would erase the first with no way back.
- A line with a conversation is kept until that conversation is opened, so a task line is not lost while you are elsewhere.
- The 6-second wait prevents “finished” from appearing when the task is actually handing off to another step.
- The identity number is needed so a repeated notice still flashes like news.

**How they fit together:** something happens and calls `show` → the line goes into `linesRef` → `sync` puts the last one on screen → a read or a timer calls `drop` → the next line appears.

## 9. The settings button and window

**What you see:** the gear next to the text box opens a small window in the middle of the screen. It has the owner's name and two on/off switches: 护眼提醒 and 任务提示.

**The code pieces:**

- **Constants** ([L333-334](../fatfish-sidebar-pet/client.js#L333-L334)): the storage name `ffc.settings.v1` and the defaults — name `老大`, both switches on.
- **Function `loadSettings`** ([L337-353](../fatfish-sidebar-pet/client.js#L337-L353)): reads the saved JSON and checks it. A missing or broken record falls back to the defaults.
- **Function `saveSettings`** ([L355-361](../fatfish-sidebar-pet/client.js#L355-L361)): turns the settings into JSON text and stores them in the browser's storage box.
- **State `settings`** ([L511](../fatfish-sidebar-pet/client.js#L511)): the current values.
- **State `settingsOpen`** ([L512](../fatfish-sidebar-pet/client.js#L512)): whether the window is open.
- **Function `updateSettings`** ([L521-527](../fatfish-sidebar-pet/client.js#L521-L527)): takes one change, merges it, saves it, and redraws.
- **Ref `settingsRef`** ([L513](../fatfish-sidebar-pet/client.js#L513), [L529](../fatfish-sidebar-pet/client.js#L529)): keeps the latest values for blocks that run later, so they do not read an old name.
- **Component `SettingsWindow`** ([L377-436](../fatfish-sidebar-pet/client.js#L377-L436)): the window itself.
  - **Focus** ([L380-382](../fatfish-sidebar-pet/client.js#L380-L382)): puts the cursor in the name box when the window opens.
  - **Escape handler** ([L383-391](../fatfish-sidebar-pet/client.js#L383-L391)): closes the window on the Escape key.
  - **Switch row** ([L393-402](../fatfish-sidebar-pet/client.js#L393-L402)): one reusable piece for a title, a hint, and an on/off switch.
  - **The window** ([L404-436](../fatfish-sidebar-pet/client.js#L404-L436)): the name box, the two switches, and the close button.
- **Gear button** ([L1026-1034](../fatfish-sidebar-pet/client.js#L1026-L1034)): clicking it sets `settingsOpen` to true.
- **Switch-off blocks** ([L899-907](../fatfish-sidebar-pet/client.js#L899-L907)): when a switch is turned off, the lines it owns are removed.

**Why each is needed:**

- The settings are saved as JSON so they survive closing the app.
- The window updates on every change, so there is no separate Save button.
- The ref is needed because the blocks that run on a timer must read the latest name, not the name from the first draw.
- The switch-off blocks are needed so turning a feature off also removes its current line.

**How they fit together:** click the gear → the window opens → a change calls `updateSettings` → the values are saved and redrawn → close with Escape, the shaded area, the ×, or 完成.

## 10. The notification request

**What you see:** a Mac banner when a task finishes or something is waiting, and the app window is hidden or another app is in front.

**The code pieces:**

- **Ref `lastBannerRef`** ([L736](../fatfish-sidebar-pet/client.js#L736)): the time of the last banner.
- **Function `banner`** ([L737-753](../fatfish-sidebar-pet/client.js#L737-L753)): the request.
  - **Gates** ([L738-742](../fatfish-sidebar-pet/client.js#L738-L742)): the task-notice switch is on, the window is hidden or no longer the active window, and at least 3 seconds have passed since the last banner.
  - **The message** ([L743-751](../fatfish-sidebar-pet/client.js#L743-L751)): an API call that sends JSON `{ text: "..." }` to the computer-side half.
- **Callers** ([L798](../fatfish-sidebar-pet/client.js#L798), [L871](../fatfish-sidebar-pet/client.js#L871)): the finish block and the waiting block both call `banner`.

**Why each is needed:**

- The text box only works if you are looking at the window, so the banner reaches you elsewhere.
- The 3-second floor stops a burst of events from stacking banners.
- The message is JSON because that is the shape the computer-side half reads.
- The API call is needed because a page is not allowed to start a program; the computer-side half is.

**How they fit together:** an event happens → the gates pass → the page sends JSON → the computer-side half shows the banner.

The computer-side half and the Mac app are separate files and are not explained here.

## 11. The top and bottom of the file

**What you see:** nothing. This is how the file plugs into the app.

**The code pieces:**

- **Loader call** ([L14-16](../fatfish-sidebar-pet/client.js#L14-L16)): the app's way of loading a browser file. The name must match the package name.
- **Returned value** ([L1055-1069](../fatfish-sidebar-pet/client.js#L1055-L1069)): the file returns `{ inject: ['slots'], apply }`. `inject` says “wait until the app's reserved-spot system (`slots`) is ready.” `apply` is the function the app calls to start the plugin.
- **Registrations** ([L1058-1066](../fatfish-sidebar-pet/client.js#L1058-L1066)): `apply` puts `NoNewSession` into the New Session spot and `Pet` into the spot that covers the whole window.

**Why each is needed:**

- A browser file cannot draw by itself; it must be loaded and placed in a reserved spot.
- The registrations are the two places the plugin plugs into the app: one removes a button, the other draws the pet and everything under it.

**How they fit together:** the app loads the file → the file returns a plugin → the app calls `apply` → the two pieces appear in their reserved spots.

## The order to read it

If you want to follow the file itself:

1. fixed numbers — `L22-49`
2. style rules — `L51-329`
3. helpers — `L331-375`
4. settings window — `L377-436`
5. measuring — `L438-506`
6. the pet — `L508-1048`
7. registrations — `L1051-1069`

Then pick one section above and follow its line links.
