const viewer = document.querySelector('.compare')
const slider = viewer.querySelector('input')
slider.oninput = () => viewer.style.setProperty('--split', slider.value + '%')
const choices = document.querySelectorAll('[data-level]')
const mode = viewer.querySelector('.mode')
const [mask, field] = viewer.querySelectorAll('img')
const caption = document.querySelector('.caption')
let level = 'object'
let rgb = false

function render() {
  caption.textContent = level === 'object'
    ? 'One mask per screw'
    : 'Separate masks for each head and shaft'
  mask.src = 'assets/' + level + '-mask.webp'
  mask.alt = caption.textContent
  field.src = rgb ? 'assets/input.webp' : 'assets/' + level + '-sdf.webp'
  field.alt = rgb ? 'Original screw image' : level + '-level signed distance field'
  viewer.querySelector('b').textContent = rgb ? 'RGB' : 'SDF'
  slider.setAttribute('aria-label', rgb ? 'Compare RGB and mask' : 'Compare SDF and mask')
  mode.textContent = rgb ? 'Show SDF' : 'Show RGB'
  mode.setAttribute('aria-pressed', String(rgb))
  choices.forEach(item => item.setAttribute('aria-pressed', String(item.dataset.level === level)))
}

choices.forEach(button => button.onclick = () => {
  level = button.dataset.level
  render()
})
mode.onclick = () => {
  rgb = !rgb
  render()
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
