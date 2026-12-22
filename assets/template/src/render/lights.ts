import { total } from '../game/lights.ts'

export function draw(canvas: HTMLCanvasElement, count: number): void {
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error("Canvas 2D is unavailable")
  const palette = getComputedStyle(canvas)
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  for (let i = 0; i < total; i++) {
    ctx.beginPath()
    ctx.arc(50 + 100 * i, 50, 32, 0, Math.PI * 2)
    ctx.lineWidth = 5
    ctx.strokeStyle = palette.getPropertyValue('--ink').trim()
    if (i < count) {
      ctx.fillStyle = palette.getPropertyValue('--accent').trim()
      ctx.fill()
    }
    ctx.stroke()
  }
}
