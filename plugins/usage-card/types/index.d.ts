export type Limit = { kind: string; percentUsed: number; resetsAt?: string }

export type Cache = {
  // Whole minutes until the chat's cache expires, rounded up; 0 once it is cold.
  minutesLeft: number
  ttl: '5m' | '1h'
  // What the next message sends again once the cache is cold. Missing until a reply reports it.
  resendTokens?: number
}

export type Snapshot = {
  contextTokens?: number
  contextWindow: number
  contextPercent?: number
  limits: Limit[]
  costUsd?: number
  // Missing before the chat's first reply.
  cache?: Cache
  startedAt: number
  // The reading's time, in whole minutes, so the clock and countdowns redraw once a minute.
  at: number
}

declare module 'claude-code' {
  interface PluginState {
    'usage-card': { snapshot: Snapshot | null; isOpen: boolean }
  }
}
