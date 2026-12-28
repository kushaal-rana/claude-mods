import type { SessionPromptCache } from 'claude-code'
import { expect, mock, test } from 'claude-code/testing'

import { isProjectWake, usageLine } from './register.js'

const band = { hasSurvey: false, isWorking: false, maxRows: 6, bodyColumns: 120 } as any
const bar = { modes: [] } as any

const usage = {
  startedAt: Date.now() - 2 * 3_600_000,
  context: { tokens: 383_000, window: 1_000_000, percent: 38 },
  rateLimits: [
    { kind: 'five_hour', percentUsed: 12, resetsAt: new Date(Date.now() + 4 * 3_600_000).toISOString() },
    { kind: 'seven_day', percentUsed: 26, resetsAt: new Date(Date.now() + 3 * 86_400_000).toISOString() },
  ],
  cost: { usd: 16.784 },
}

const MINUTE = 60_000

// What the engine reports at each reading. A test changes `cache` or `status` as the chat moves on.
type World = { cache?: SessionPromptCache; status?: 'busy' | 'idle' }

const warm = (minutes: number, more: Partial<SessionPromptCache> = {}): SessionPromptCache => ({
  isWarm: true,
  expiresAt: Date.now() + minutes * MINUTE,
  ttl: '1h',
  recacheTokens: 180_000,
  ...more,
})

const setup = async (
  $: any,
  on: any,
  options: { isOpen?: boolean; calls?: string[]; hasLimits?: boolean; world?: World } = {},
) => {
  const calls = options.calls ?? []
  const world = options.world ?? {}
  const clock = mock.clock(on, { now: Date.now() })
  mock.store(on, options.isOpen === undefined ? {} : { isOpen: options.isOpen })
  on('session.usage', () => ({
    value: { ...usage, rateLimits: options.hasLimits === false ? [] : usage.rateLimits, promptCache: world.cache },
  }))
  on('session.info', () => ({ value: { state: { status: world.status ?? 'idle' } } }) as any)
  on('session.start', (_$: unknown, e: { cwd: string }) => ({ cwd: e.cwd }))
  on('command.register', () => ({ value: undefined }) as any)
  on('command.run', (_$: unknown, e: { command: string }) => {
    calls.push(`/${e.command}`)
    return { text: '' }
  })
  on('ui.toast', (_$: unknown, e: { text: string }) => {
    calls.push('toast: ' + e.text)
    return { value: undefined } as any
  })
  on('ui.render', () => ({ type: 'engine', ref: 1 }) as const)
  await $.session.start({ cwd: '/tmp', surface: 'desktop', isInteractive: true })

  return { calls, clock }
}

test('the bottom-bar pill shows context and the 5-hour limit, short, after what else is drawn there', async ($, on) => {
  await setup($, on)
  const ui = await $.ui.mount({ plugin: 'usage-card', surface: 'desktop', component: 'SessionMode', props: bar })
  const drawn = JSON.stringify(await ui.drawn())

  // Short enough to fit beside live-voice's "Voice on".
  expect(drawn).toContain('"label":"38% · 12%"')
  // live-voice's Talk button and the mode labels stay beside it.
  expect(drawn).toContain('"type":"engine"')
})

test('the card is open in a new chat, with every figure and only a Hide button', async ($, on) => {
  await setup($, on)
  const card = await $.ui.mount({ plugin: 'usage-card', surface: 'desktop', component: 'AbovePrompt', props: band })

  const drawn = JSON.stringify(await card.drawn())
  expect(drawn).toContain('383k of 1M tokens')
  expect(drawn).toContain('5-hour limit')
  expect(drawn).toMatch(/resets in 4h \d+m/)
  expect(drawn).toContain('Weekly limit')
  expect(drawn).toContain('API ≈ $16.78')
  expect(drawn).toContain('"label":"Hide"')
  // No Compact button, by design: the card only reports.
  expect(drawn).not.toContain('Compact')
})

for (const surface of ['desktop', 'terminal'] as const) {
  test(`draws the card on the ${surface}`, async ($, on) => {
    await setup($, on)
    const ui = await $.ui.mount({ plugin: 'usage-card', surface, component: 'AbovePrompt', props: band })
    const drawn = JSON.stringify(await ui.drawn())

    expect(drawn).toContain('Context')
    expect(drawn).toMatch(/"(1h 59m|2h 0m)"/)
    // What other mods draw in the band stays, above the card.
    expect(drawn).toContain('"type":"engine"')
  })
}

test('Hide closes the card, and the pill opens it again', async ($, on) => {
  await setup($, on)
  const ui = await $.ui.mount({ plugin: 'usage-card', surface: 'desktop', component: 'AbovePrompt', props: band })
  expect(JSON.stringify(await ui.drawn())).toContain('5-hour limit')

  await ui.press({ key: 'hide' })
  expect(JSON.stringify(await ui.drawn())).not.toContain('5-hour limit')

  const pill = await $.ui.mount({ plugin: 'usage-card', surface: 'desktop', component: 'SessionMode', props: bar })
  await pill.press({ key: 'usage-pill' })
  expect(JSON.stringify(await ui.drawn())).toContain('5-hour limit')
})

test('a Hide saved by version 1.0.0 no longer keeps the card closed', async ($, on) => {
  await setup($, on, { isOpen: false })
  const ui = await $.ui.mount({ plugin: 'usage-card', surface: 'desktop', component: 'AbovePrompt', props: band })

  expect(JSON.stringify(await ui.drawn())).toContain('5-hour limit')
})

test('the pill reads "Ctx" alone when the plan reports no limits', async ($, on) => {
  await setup($, on, { hasLimits: false })
  const ui = await $.ui.mount({ plugin: 'usage-card', surface: 'desktop', component: 'SessionMode', props: bar })

  expect(JSON.stringify(await ui.drawn())).toContain('"label":"Ctx 38%"')
})

test('/usage-card toggles the card', async ($, on) => {
  await setup($, on)
  const ui = await $.ui.mount({ plugin: 'usage-card', surface: 'desktop', component: 'AbovePrompt', props: band })
  await $.command.run({ command: 'usage-card', args: '' } as any)
  expect(JSON.stringify(await ui.drawn())).not.toContain('Weekly limit')

  await $.command.run({ command: 'usage-card', args: 'on' } as any)
  expect(JSON.stringify(await ui.drawn())).toContain('Weekly limit')

  await $.command.run({ command: 'usage-card', args: 'off' } as any)
  expect(JSON.stringify(await ui.drawn())).not.toContain('Weekly limit')
})

test('a project thread gets one usage line, a normal chat none', async () => {
  expect(isProjectWake('<wake reason="mention">hi</wake>')).toBe(true)
  expect(isProjectWake('hi')).toBe(false)
  expect(usageLine(16, usage.rateLimits)).toBe('Context 16% · 5-hour 12% · weekly 26%')
  expect(usageLine(undefined, [])).toBe('')
})

for (const surface of ['desktop', 'terminal'] as const) {
  const cacheTile = async ($: any, on: any, cache?: SessionPromptCache) => {
    await setup($, on, { world: { cache } })
    const ui = await $.ui.mount({ plugin: 'usage-card', surface, component: 'AbovePrompt', props: band })
    // From the tile's label on, so another tile's color can't pass for this one's.
    const drawn = JSON.stringify(await ui.drawn())
    expect(drawn).toContain('"Cache"')

    return drawn.slice(drawn.indexOf('"Cache"'))
  }

  test(`a warm cache is green, with the time left and the size, on the ${surface}`, async ($, on) => {
    const tile = await cacheTile($, on, warm(41.5))
    expect(tile).toContain('42m left')
    expect(tile).toContain('180k to resend')
    expect(tile).toContain('#34C759')
  })

  test(`a cache in its last 5 minutes is orange on the ${surface}`, async ($, on) => {
    const tile = await cacheTile($, on, warm(4))
    expect(tile).toContain('4m left')
    expect(tile).toContain('#FF9F0A')
  })

  test(`a big cold chat is red on the ${surface}`, async ($, on) => {
    const tile = await cacheTile($, on, warm(-3, { isWarm: false }))
    expect(tile).toContain('"Cold"')
    expect(tile).toContain('180k to resend')
    expect(tile).toContain('#FF453A')
  })

  test(`a small cold chat is gray on the ${surface}`, async ($, on) => {
    const tile = await cacheTile($, on, warm(-3, { isWarm: false, recacheTokens: 40_000 }))
    expect(tile).toContain('40k to resend')
    expect(tile).toContain('#8E8E93')
  })

  test(`every tile and Hide sit in one row that never folds on the ${surface}`, async ($, on) => {
    await setup($, on, { world: { cache: warm(42) } })
    const ui = await $.ui.mount({ plugin: 'usage-card', surface, component: 'AbovePrompt', props: band })
    const drawn = JSON.stringify(await ui.drawn())

    for (const label of ['Context', '5-hour limit', 'Weekly limit', 'Session', 'Cache', 'Hide']) {
      expect(drawn).toContain(`"${label}"`)
    }
    expect(drawn).not.toContain('flexWrap')
  })

  test(`a chat with no reply yet has no cache reading on the ${surface}`, async ($, on) => {
    const tile = await cacheTile($, on)
    expect(tile).toContain('after first reply')
    expect(tile).not.toContain('Cold')
  })

  test(`the size is left out until a reply reports it on the ${surface}`, async ($, on) => {
    const tile = await cacheTile($, on, warm(30, { recacheTokens: undefined }))
    expect(tile).toContain('30m left')
    expect(tile).toContain('size after reply')
  })
}

test('a 5-minute cache is green until its last minute, and never gets a heads-up', async ($, on) => {
  const { calls, clock } = await setup($, on, { world: { cache: warm(5, { ttl: '5m', recacheTokens: 400_000 }) } })
  const ui = await $.ui.mount({ plugin: 'usage-card', surface: 'desktop', component: 'AbovePrompt', props: band })
  const tile = async () => {
    const drawn = JSON.stringify(await ui.drawn())

    return drawn.slice(drawn.indexOf('"Cache"'))
  }
  expect(await tile()).toContain('#34C759')

  await clock.advance(4.5 * MINUTE)
  expect(await tile()).toContain('1m left')
  expect(await tile()).toContain('#FF9F0A')
  expect(calls).toEqual([])
})

test('a big chat gets one heads-up in its last 5 minutes, and another after the next cooldown', async ($, on) => {
  const world: World = { cache: warm(60) }
  const { calls, clock } = await setup($, on, { world })

  await clock.advance(54 * MINUTE)
  expect(calls).toEqual([])

  await clock.advance(2 * MINUTE)
  expect(calls).toEqual(['toast: ⏳ This chat goes cold in 5 minutes. After that, your next message resends 180k tokens.'])

  // Nothing more while it runs out and stays cold.
  await clock.advance(20 * MINUTE)
  expect(calls).toHaveLength(1)

  // A new message warms it again: a new hour, and a new heads-up at its end.
  world.cache = warm(0, { expiresAt: clock.now() + 60 * MINUTE })
  await clock.advance(56 * MINUTE)
  expect(calls).toHaveLength(2)
})

test('no heads-up for a small chat, or one whose size is unknown', async ($, on) => {
  const world: World = { cache: warm(4, { recacheTokens: 149_000 }) }
  const { calls, clock } = await setup($, on, { world })
  await clock.advance(MINUTE)
  world.cache = { ...warm(4), recacheTokens: undefined }
  await clock.advance(MINUTE)

  expect(calls).toEqual([])
})

test('the heads-up waits while Claude is working', async ($, on) => {
  const world: World = { cache: warm(4), status: 'busy' }
  const { calls, clock } = await setup($, on, { world })
  await clock.advance(MINUTE)
  expect(calls).toEqual([])

  world.status = 'idle'
  await clock.advance(10_000)
  expect(calls).toHaveLength(1)
  expect(calls[0]).toContain('goes cold in 3 minutes')
})
