import './styles/tokens.css'
import './styles/screen.css'
import { advance, total } from './game/lights.js'
import { draw } from './render/lights.js'

const canvas = document.querySelector('canvas')
const button = document.querySelector('button')
const status = document.querySelector('[role=status]')
const zh = navigator.language.toLowerCase().startsWith('zh')
document.documentElement.lang = zh ? 'zh' : 'en'
const labels = zh ? ['已点亮 ', '重新开始', '点亮一盏灯'] : ['Lights on ', 'Restart', 'Light one lamp']
let count = 0
function render() {
  draw(canvas, count)
  status.textContent = labels[0] + count + ' / ' + total
  button.textContent = count === total ? labels[1] : labels[2]
}
button.addEventListener('click', () => {
  count = advance(count)
  render()
})
render()
