import { advance, total } from '../game/lights.ts'
import { draw } from '../render/lights.ts'
import { bindControls } from '../ui/controls.ts'

export function start(root: Document): void {
  const canvas = root.querySelector('canvas')
  if (!canvas) throw new Error('Missing game canvas')
  let count = 0
  const updateControls = bindControls(root, () => {
    count = advance(count)
    render()
  })
  const render = (): void => {
    draw(canvas, count)
    updateControls(count, total)
  }
  render()
}
