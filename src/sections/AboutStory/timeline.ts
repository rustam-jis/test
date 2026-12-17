/*
 * The story is one pinned stage; scrolling moves time. 1 unit of time = one screen height of scroll.
 * Every number here is a moment on that timeline.
 */

export const DURATION = 17.4

/** When a text block starts to appear and when it is gone. */
export const text = {
  before: [0.95, 2.4],
  agencies: [2.6, 3.9],
  services: [3.95, 5.45],
  life: [5.75, 8.95],
  actions: [9.2, 11.5],
  gone: [11.5, 13.25],
  time: [13.25, 14.05],
  support: [14.05, 16.1],
  finale: [16.9, 999],
} satisfies Record<string, [number, number]>

/** Old stops: the dot lands on the first at `start`, then on the next every `step`. */
export const stops = { start: 0.92, step: 0.24, gather: [2.3, 2.6] } as const

/** Disc with the counters: 32 agencies, then 840 services on the dial. */
export const disc = { in: 2.6, openDial: [3.8, 4.05], count: [4, 5.05], out: 5.35 } as const

/** The dot is a planet; life stages roll over its horizon. */
export const planet = { in: 5.8, roll: [6, 8.7], out: 8.95 } as const

/** The dot is the bullet of the active verb. */
export const verbs = { start: 9.4, step: 0.55 } as const

/** The dot strikes the words out. */
export const strike = { start: 11.9, step: 0.32, draw: 0.22 } as const
export const strikeEnd = strike.start + 3 * strike.step + strike.draw

/** The dot is the full stop, then "typing…", then the assistant's avatar. */
export const chat = { period: 13.5, periodEnd: 14, question: 14.15, typing: 14.4, typingEnd: 14.85, avatar: 15, channels: 15.4, out: 15.95 } as const

/** Tiles come back, the dot breathes them in, then opens into the sky and lets them out. */
export const finale = { tiles: 15.95, centre: 16.3, inhaled: 16.62, burst: 16.92, exhale: 16.88, exit: [16.95, 17.25] } as const
