export function bindControls(root: Document, onPress: () => void) {
  const button = root.querySelector('button')
  const status = root.querySelector('[role=status]')
  if (!button || !status) throw new Error('Missing lamp controls')
  button.addEventListener('click', onPress)
  return (count: number, total: number) => {
    status.textContent = `Lights on ${count} / ${total}`
    button.textContent = count === total ? 'Restart' : 'Light one lamp'
  }
}
