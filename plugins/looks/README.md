# looks

Five calm, animated looks that fill the window behind your chat. Each one is a slow scene with matching colors and solid message cards, so the text stays easy to read.

## Using it

| Command | Look |
| :---- | :---- |
| `/look focus` | **Deep Work, First Light:** near black, the first gold of dawn along the horizon, and six small work quotes at the edges |
| `/look contour` | **Deep Work, Contour Map:** a dark contour map with a dotted gold trail to the summit, and six small work quotes at the edges |
| `/look deccan` | **Deccan Dusk:** a Hyderabad evening with slow stars and paper lanterns over granite boulders |
| `/look monsoon` | **Monsoon Garden:** soft rain falling past dark leaves |
| `/look summit` | **Golden Summit:** moonlit ridges with slow golden particles rising |
| `/look off` | Claude's normal look |

`/look` on its own lists them and marks the one new chats open with.

- **It remembers:** your last pick, off included, is what new chats open with. Until you pick one, nothing changes.
- **Chats already open** keep the look they have. Type `/look` there to switch them too.
- **Sound:** each look carries a quiet ambience. It plays only if you turn theme sound on in the app.

## How it works

One hooks module (`hooks/register.tsx`):

- `/look <name>` sets the session's theme (`$.theme.set`): colors, scene, message cards and ambience. `/look off` clears it (`$.theme.clear`).
- The scenes are animated SVGs drawn by `ui.render` on `Backdrop`. There are no image or sound files.
- Your last pick is kept in the mod's store. With none saved, or off, the mod leaves the theme alone when a chat starts, so another mod's theme stands.
- `hooks/make-colors.js` is Claude Code's own color helper, copied as it is. It builds a full palette from a few colors and checks the contrast.

**What it runs on your computer:** nothing. It reads nothing else and sends nothing anywhere.

## Installing it

In a terminal:

```bash
claude plugin marketplace add https://github.com/kushaal-rana/claude-mods.git
```

```bash
claude plugin install looks@kushaal-mods
```

Then open a new chat, or type `/reload-plugins` in an open one. The scenes need the desktop app.

## Checking it

```bash
claude plugin validate plugins/looks
claude plugin test plugins/looks
```

The tests in `hooks/looks.test.ts` cover every scene and command, the remembered pick, and going back to the normal look.
