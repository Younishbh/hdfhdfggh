export function shortText(s: string, n = 120) {
  if (!s) return ''
  return s.length > n ? s.slice(0, n - 1) + '…' : s
}
