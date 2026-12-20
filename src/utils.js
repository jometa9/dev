const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const parse = (ym) => {
  const [y, m] = ym.split('-').map(Number)
  return { y, m }
}

export const formatMonth = (ym) => {
  if (!ym) return 'Present'
  const { y, m } = parse(ym)
  return `${MONTHS[m - 1]} ${y}`
}

const monthsBetween = (start, end) => {
  const s = parse(start)
  const now = new Date()
  const e = end ? parse(end) : { y: now.getFullYear(), m: now.getMonth() + 1 }
  // LinkedIn counts both start and end months
  return (e.y - s.y) * 12 + (e.m - s.m) + 1
}

export const formatDuration = (total) => {
  const y = Math.floor(total / 12)
  const m = total % 12
  const parts = []
  if (y) parts.push(`${y} yr${y > 1 ? 's' : ''}`)
  if (m) parts.push(`${m} mo${m > 1 ? 's' : ''}`)
  return parts.join(' ') || '1 mo'
}

export const dateRange = (start, end) =>
  `${formatMonth(start)} - ${formatMonth(end)} - ${formatDuration(monthsBetween(start, end))}`

export const totalDuration = (roles) => {
  const starts = roles.map((r) => r.start).sort()
  const ends = roles.map((r) => r.end)
  const end = ends.includes(null) ? null : ends.sort().at(-1)
  return formatDuration(monthsBetween(starts[0], end))
}

// Full years since the earliest role started, e.g. 8 for Jan 2018 - Dec 2026.
export const yearsOfExperience = (items) => {
  const first = items.flatMap((c) => c.roles.map((r) => r.start)).sort()[0]
  if (!first) return 0
  const { y, m } = parse(first)
  const now = new Date()
  return Math.floor(((now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m)) / 12)
}
