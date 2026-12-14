const viewer = document.querySelector('.compare')
const slider = viewer.querySelector('input')
slider.oninput = () => viewer.style.setProperty('--split', slider.value + '%')
const choices = document.querySelectorAll('[data-scene]')
const mode = document.createElement('button')
mode.textContent = 'Show SDF'
viewer.append(mode)
mode.className = 'mode'
let sdf = false
function render(button) {
  const path = 'assets/' + button.dataset.scene
  const [output, input] = viewer.querySelectorAll('img')
  input.src = path + '0.webp'
  input.alt = button.textContent + ' input'
  output.src = path + (sdf ? '1.webp' : '2.webp')
  output.alt = button.textContent + (sdf ? ' signed distance field' : ' instance masks')
  viewer.querySelector('b+b').textContent = sdf ? 'SDF' : 'Prediction'
  choices.forEach(item => item.setAttribute('aria-pressed', String(item === button)))
}
choices.forEach(button => button.onclick = () => render(button))
mode.onclick = () => {
  sdf = !sdf
  mode.textContent = sdf ? 'Show masks' : 'Show SDF'
  render(document.querySelector('[aria-pressed=true]'))
}
const copy = document.querySelector('#copy')
copy.hidden = false
copy.onclick = async () => {
  const code = document.querySelector('code')
  try {
    await navigator.clipboard.writeText(code.textContent)
    copy.textContent = 'Copied'
  } catch {
    window.getSelection().selectAllChildren(code)
    copy.textContent = 'Text selected'
  }
  setTimeout(() => copy.textContent = 'Copy BibTeX', 2200)
}
