export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
export const mod = (value: number, count: number) => count > 0 ? ((value % count) + count) % count : 0

export function drumPosition(scrollOffset: number, scrollDistance: number, count: number) {
  return count > 1 && scrollDistance > 0 ? clamp(scrollOffset / scrollDistance, 0, 1) * (count - 1) : 0
}

export function shortestOffset(index: number, position: number, count: number) {
  let offset = mod(index - position, count)
  if (offset > count / 2) offset -= count
  return offset
}

export function getCoverDiameter(width: number, height: number, x: number, y: number) {
  return Math.ceil(2 * Math.max(Math.hypot(x, y), Math.hypot(width - x, y), Math.hypot(x, height - y), Math.hypot(width - x, height - y)))
}
