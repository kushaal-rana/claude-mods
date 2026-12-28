# Changelog

Each release is tagged `<mod>-v<version>` in git.

## usage-card 1.3.0 (2026-12-28)

- A Cache tile. It shows how long the chat stays cheap to continue (*42m left*), and how many tokens your next message sends again once that runs out (*180k to resend*). Green when warm, orange when nearly out, then "Cold" in gray, or in red for a chat of 150k tokens or more.
- One heads-up in the last 5 minutes, for a chat of 150k tokens or more on a one-hour cache. It shows once per cooldown and waits while Claude is working.
- The card stays one row with the extra tile: each column is as wide as its words, the meters are a little shorter, and long lines get trimmed in a narrow window.

## live-voice 1.1.0 (2026-12-25)

- Your message goes to Claude only when you say so. What you say collects on the card as "Your message", through any pauses, until you say "send it" (or "send", "send this", "go for it", "that's all") or press Send now. "Cancel" or "never mind" clears it. This replaces the 1.6-second wait, which could send half a thought.
- Claude no longer talks over you. An answer that is ready while you're speaking waits until you finish, and if you've asked something new it is saved for "continue" or Read last answer.

## mod-manager 1.0.1 (2026-12-23)

- `/mods` finds mods that load straight from a marketplace folder on your computer. When the install folder Claude Code recorded is missing, it looks in the marketplace's folder, and shows the version from there.
- A card for looks, with its commands.

## looks 1.0.0 (2026-12-23)

First release.

- Five animated looks that fill the window behind your chat: Deep Work with First Light (`/look focus`) or Contour Map (`/look contour`), Deccan Dusk, Monsoon Garden and Golden Summit.
- Each one brings matching colors and solid message cards, so the text stays sharp over the moving scene.
- `/look off` brings Claude's normal look back.
- Your last pick is remembered, off included, and new chats open with it. Until you pick one, nothing changes.

## usage-card 1.2.0 (2026-11-29)

- Usage in Claude project threads. A project thread has nowhere for the card to draw, so Claude now ends each thread reply with one line of figures: context, 5-hour and weekly limits.

## live-voice 1.0.1 (2026-11-07)

- The Talk button no longer hides other mods' buttons in the bottom bar. It drew over them, so break-reminder's ☕ pill and usage-card's pill never showed; now they sit beside it.

## break-reminder 1.0.0 (2026-11-07)

First release.

- A ☕ pill in the prompt's bottom bar counts down to the next break, and reads "Break time" for a minute after a reminder. Clicking it starts the clock over.
- Every 15 minutes of work: a "☕ Take a break" toast, Aurora's soft tone, and bubbles with sparkles drifting up a strip above the message box for about 8 seconds. A Mac banner when you're in another app.
- One clock for every chat on the Mac, kept in the mod's store. Every open chat shows the toast; only one plays the sound.
- 10 minutes with no message in any chat counts as a break. Only your own messages count as work, not scheduled tasks or other sessions.
- Quiet during a live-voice chat.
- `/break` commands: every, test (which reports what each part did), restart, sound (20 tones that ship with macOS), bubbles, on and off.
- The bubbles ask for a full-window backdrop first, and use the strip because today's desktop app doesn't draw backdrops yet.

## mod-manager 1.0.0 (2026-11-07)

First release.

- `/mods` opens a Mods pane with a colorful card for every installed mod: its emoji, what it does, how to use it, its version and where it came from.
- A green On or gray Off switch on each card runs Claude Code's own `claude plugin enable` or `disable`. New chats get the change; `/reload-plugins` applies it in a chat already open.
- Mods from any marketplace show up by themselves, described by their own manifest and the slash commands they register. Plugins that aren't mods stay out.
- The manager's own card is always on, so the pane can't switch itself off.

## subagents 1.0.0 (2026-11-07)

First release.

- A Subagents pane that opens by itself when Claude starts its first subagent in a chat. `/subagents` opens or closes it.
- One live card per subagent in its own color: the task, agent type and model, the step it's on, a moving bar, tool calls, tokens and time.
- Cards turn green when done, red when failed and gray when stopped. Clear finished (or `/subagents clear`) removes the finished ones.
- The top of the pane counts working and finished subagents and shows the chat's cost so far at API prices.

## usage-card 1.1.0 (2026-11-06)

- The card is open in every chat, so it's always in view.
- Hide closes it in that chat only; the next chat opens it again. Clicking the pill or `/usage-card` brings it back in the same chat.
- A Hide saved by 1.0.0 no longer keeps the card closed everywhere.

## usage-card 1.0.0 (2026-11-06)

First release.

- A pill in the prompt's bottom bar, beside the model picker, with the context and the 5-hour limit (*38% · 12%*). It's kept short to fit beside live-voice's "🎙 Voice on".
- Clicking the pill opens a card above the message box: context with tokens used, the 5-hour and weekly limits with when they reset, and the session's length and API-price cost.
- Meters turn orange at 70% and red at 90%. The card has one button, Hide, and only reports.
- `/usage-card` toggles the card. Open or closed is remembered across chats. Figures refresh every 5 seconds and after every reply.

## chime 1.0.0 (2026-11-06)

First release.

- Glass plays when a reply took 15 seconds or more. Quicker replies, interrupted replies and subagents stay quiet.
- iMessage's question tone plays when Claude needs you: a question, a plan to approve or a permission prompt.
- Quiet during a live-voice chat, so its microphone never hears the chime.
- `/chime` commands for on and off, test, the threshold, the reply and "needs you" sounds, and a sound of a chat's own (`/chime sound tink here`).
- 16 sounds, all shipped with macOS, so the mod carries no audio.

## live-voice 1.0.0 (2026-11-06)

First release.

- Reads Claude's final answer aloud, never the progress lines between tool calls, in a natural voice that runs on the Mac. Everly is the default; Hadley, Miles, Heart, Michael and Emma are in the voice menu.
- Two reading styles: a spoken retelling written by the same Claude in the same chat (default), or word for word. Code blocks and tables become a short "have a look on screen".
- Hands-free: talk over it and it pauses within a quarter second. "Mm-hmm", "okay" or a cough lets it carry on from the exact spot. A question is shown for 1.6 seconds with Cancel, then sent to Claude; "continue" goes back to the interrupted reading.
- Voice commands: continue, wait, stop, slower, faster, repeat, go back, skip, read from the part about…, catch me up, never mind, stop listening, turn off the voice chat.
- Card above the prompt with live captions, speed from 1x to 2x, voice picker, mute, Read last answer, Catch me up and Read selection.
- 🎙 Talk button in the prompt's bottom bar. Voice is off in every chat until it's pressed.
- Helper program: Phonon and Kokoro voices on the CPU, Apple's on-device speech recognition, Apple's echo cancellation, Silero voice detection. Nothing but the questions themselves leaves the Mac.
