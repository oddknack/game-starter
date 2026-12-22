// Replace this input demo with the first game mechanic.
export const total = 3
export function advance(count: number): number {
  return count === total ? 0 : count + 1
}
