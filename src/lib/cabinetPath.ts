/** Kabinet variants: `/kabinet` → home with the category cards; `/kabinet/v2` → home without them. */
const V2 = '/kabinet/v2'

const path = window.location.pathname

/** Address of the open variant's home — the Kabinet menu builds its links on it, so browsing stays in that variant. */
export const cabinetBase = path === V2 || path.startsWith(`${V2}/`) ? V2 : '/kabinet'
