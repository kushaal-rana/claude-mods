import { expect, test } from 'claude-code/testing'

const NAMES = ['deccan', 'monsoon', 'summit', 'focus', 'contour']

// A desktop chat with a store the test can read, and every theme call written down.
async function open($: any, on: any, saved?: unknown) {
  const store: Record<string, unknown> = saved === undefined ? {} : { look: saved }
  const sets: any[] = []
  const clears: number[] = []
  on('store.get', (_$: unknown, e: { key: string }) => ({ value: store[e.key] }) as any)
  on('store.set', (_$: unknown, e: { key: string; value: unknown }) => {
    store[e.key] = e.value

    return { value: undefined } as any
  })
  on('theme.set', (_$: unknown, e: any) => {
    sets.push(e)

    return { value: { isDrawn: true, requestId: 'x' } } as any
  })
  on('theme.clear', () => {
    clears.push(1)

    return { value: { isDrawn: false, reason: 'cleared' } } as any
  })
  on('command.register', () => ({ value: undefined }) as any)
  on('session.start', (_$: unknown, e: { cwd: string }) => ({ cwd: e.cwd }))
  await $.session.start({ cwd: '/tmp', surface: 'desktop', isInteractive: true })
  const look = async (args: string) => String((await $.command.run({ command: 'look', args })).text)

  return { store, sets, clears, look }
}

for (const scene of NAMES) {
  test(`the ${scene} scene draws`, async $ => {
    const ui = await $.ui.mount({ plugin: 'looks', surface: 'desktop', component: 'Backdrop', props: { scene, plugin: 'looks' } } as never)
    expect((await ui.find({ type: 'Svg' })) === undefined).toEqual(false)
    await ui.unmount()
  })

  test(`/look ${scene} sets the full look and remembers it`, async ($, on) => {
    const chat = await open($, on)
    await chat.look(scene)
    expect(chat.sets.length).toEqual(1)
    const set = JSON.stringify(chat.sets[0])
    expect(set.includes(`"scene":"${scene}"`)).toEqual(true)
    expect(set.includes('"style"')).toEqual(true)
    expect(chat.store.look).toEqual(scene)
  })
}

test('a chat with nothing picked keeps the normal look', async ($, on) => {
  const chat = await open($, on)
  expect(chat.sets.length).toEqual(0)
  expect(chat.clears.length).toEqual(0)
})

test('a new chat opens with the last pick', async ($, on) => {
  const chat = await open($, on, 'contour')
  expect(chat.sets.length).toEqual(1)
  expect(JSON.stringify(chat.sets[0]).includes('"scene":"contour"')).toEqual(true)
})

test('/look off clears the look and remembers it', async ($, on) => {
  const chat = await open($, on, 'focus')
  const text = await chat.look('off')
  expect(chat.clears.length).toEqual(1)
  expect(chat.store.look).toEqual('off')
  expect(text.includes('normal look')).toEqual(true)
})

test('a new chat after /look off sets and clears nothing', async ($, on) => {
  const chat = await open($, on, 'off')
  expect(chat.sets.length).toEqual(0)
  expect(chat.clears.length).toEqual(0)
})

test('a saved look that no longer exists is ignored', async ($, on) => {
  const chat = await open($, on, 'palace')
  expect(chat.sets.length).toEqual(0)
})

test('/look alone lists every look and off, and changes nothing', async ($, on) => {
  const chat = await open($, on, 'summit')
  const text = await chat.look('')
  for (const name of [...NAMES, 'off']) {
    expect(text.includes(`/look ${name}`)).toEqual(true)
  }
  expect(text.includes('Summit (new chats open with this)')).toEqual(true)
  expect(chat.sets.length).toEqual(1)
  expect(chat.store.look).toEqual('summit')
})
