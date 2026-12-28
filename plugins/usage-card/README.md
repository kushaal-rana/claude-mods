# usage-card

See how much of your context and usage limits a chat has used, without asking. A card above the message box shows the full picture in every chat, and a small pill in the prompt's bottom bar shows the context and the 5-hour limit at a glance.

## Using it

- **The pill** sits in the bottom bar beside the model picker: *38% · 12%* is the context, then the 5-hour limit. It's kept short so it fits beside live-voice's "🎙 Voice on". It shows "Usage" until the first reading comes in, and *Ctx 38%* when your plan reports no limits.
- **The card** is open above the message box in every chat, one row of columns:
  - **Context:** how full the context window is, with a meter, and tokens used out of the window.
  - **5-hour limit** and **Weekly limit:** how much of each is used, and when it resets (a countdown within a day, a day and time within the week, a date beyond that).
  - **Session:** how long this chat has run, and what it would have cost at API prices (*API ≈ $…*; plans like Max don't charge this).
  - **Cache:** whether the chat is still quick and cheap to continue (see below).
- **Meters** are green, turn orange at 70% and red at 90%.
- **Hide** closes the card in this chat only; the next chat opens it again. Click the pill to bring it back. There's no Compact button by design: the card only reports.
- `/usage-card` toggles the card in this chat, and `/usage-card on` and `/usage-card off` set it.

The figures refresh every 5 seconds and after every reply. The card is always one row: in a narrow window, long lines get trimmed with "…".

## The Cache tile

Claude keeps a chat in a cache for a while after each message, an hour or 5 minutes depending on your setup. While it's there, your next message is cheap. Once it expires, your next message sends the whole chat again, which uses more of your limits. The tile shows where the chat stands:

| The tile says | What it means |
| :---- | :---- |
| 🟢 *42m left*, *180k to resend* | The cache is warm. If it expires, 180k tokens get sent again. |
| 🟠 *4m left* | It's in its last 5 minutes (the last minute on a 5-minute cache). |
| ⚪ *Cold*, *40k to resend* | It has expired. Your next message sends 40k tokens again. |
| 🔴 *Cold*, *180k to resend* | The same, for a big chat: 150k tokens or more. |
| *—*, *after first reply* | Nothing to show until Claude's first reply. |

*Size after reply* means the size isn't known until Claude's next reply.

**One heads-up:** a chat of 150k tokens or more on a one-hour cache shows a message in its last 5 minutes: *⏳ This chat goes cold in 5 minutes. After that, your next message resends 180k tokens.* It shows once per cooldown, waits while Claude is working, and still shows when the card is hidden. It appears only in that chat.

The size is in tokens, not dollars, because Claude Code gives a mod no price for it.

**In Claude projects:** a project thread on your computer has no screen a mod can draw on, so the card and pill can't show there. Instead, Claude ends each reply in the thread with one line, like _📊 Context 16% · 5-hour 7% · weekly 63%_. The figures are from when your message arrived.

## How it works

One hooks module (`hooks/register.tsx`) with its state contract in `types/index.d.ts`:

- `$.session.usage()` gives the context window, the rate-limit windows from the last API response, the session's cost and when it started, and the prompt cache's expiry and size. A 5-second `$.clock.every` timer and `turn.complete` read it; the pill and card only redraw when a figure changes.
- The pill is drawn at the `SessionMode` render site. It draws whatever else is there first (the mode labels, live-voice's 🎙 Talk button), then adds itself.
- The card is drawn at `AbovePrompt`, under anything another mod draws there. It steps aside while a survey holds that band.
- The heads-up is a `$.ui.toast` from the same 5-second refresh, so it adds no timer. It checks `$.session.info()` first, to stay quiet while Claude is working.
- `/usage-card` is a registered command.
- In a Claude project thread (its messages arrive wrapped in a `<wake>` tag), a `prompt.submit` hook adds the figures to the message as hidden context and asks Claude to end its thread reply with them.

**What it runs on your computer:** nothing. It reads the session's own usage figures and sends nothing anywhere.

## Installing it

In a terminal:

```bash
claude plugin marketplace add https://github.com/kushaal-rana/claude-mods.git
```

```bash
claude plugin install usage-card@kushaal-mods
```

Then open a new chat, or type `/reload-plugins` in an open one.

## Checking it

```bash
claude plugin validate plugins/usage-card
claude plugin test plugins/usage-card
```

The tests in `hooks/usage.test.ts` cover the pill label (with and without limits), the card open in a new chat, the card on the desktop and in the terminal, Hide and the pill bringing it back, the command, the Cache tile in each state on both, and when the heads-up shows and when it doesn't.
