import './styles/tokens.css'
import './styles/screen.css'
import { advance, total } from './game/lights.js'
import { draw } from './render/lights.js'

const canvas = document.querySelector('canvas')
const button = document.querySelector('button')
const status = document.querySelector('[role=status]')
let count = 0
function render() {
  draw(canvas, count)
  status.textContent = `Lights on ${count} / ${total}`
  button.textContent = count === total ? 'Restart' : 'Light one lamp'
}
button.addEventListener('click', () => {
  count = advance(count)
  render()
})
render()
