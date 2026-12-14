const viewer = document.querySelector('.compare')
const slider = viewer.querySelector('input')
slider.oninput = () => viewer.style.setProperty('--split', slider.value + '%')
const choices = document.querySelectorAll('[data-level]')
const mode = viewer.querySelector('.mode')
const [mask, field] = viewer.querySelectorAll('img')
const caption = document.querySelector('.caption')
const scenes = document.querySelectorAll('[data-scene]')
const captions = {
  screw: {object: 'One mask per screw', part: 'Separate masks for heads and shafts'},
  pet: {object: 'One mask per bottle', part: 'Separate masks for caps and bottle bodies'},
  tube: {object: 'One mask for the bundle', part: 'One mask per tube'}
}
let scene = 'screw'
let level = 'object'
let rgb = false

function render() {
  const path = 'assets/' + scene + '-'
  caption.textContent = captions[scene][level]
  mask.src = path + level + '-mask.webp?v=fig4'
  mask.alt = caption.textContent
  const input = level === 'part' && scene !== 'tube' ? 'part-input' : 'input'
  field.src = path + (rgb ? input : level + '-sdf') + '.webp?v=fig4'
  field.alt = (rgb ? 'Original image' : level + '-level signed distance field') + ' — ' + caption.textContent
  scenes.forEach(item => item.setAttribute('aria-pressed', String(item.dataset.scene === scene)))
  viewer.querySelector('b').textContent = rgb ? 'RGB' : 'SDF'
  slider.setAttribute('aria-label', rgb ? 'Compare RGB and mask' : 'Compare SDF and mask')
  mode.textContent = rgb ? 'Show SDF' : 'Show RGB'
  mode.setAttribute('aria-pressed', String(rgb))
  choices.forEach(item => item.setAttribute('aria-pressed', String(item.dataset.level === level)))
}

scenes.forEach(button => button.onclick = () => {
  scene = button.dataset.scene
  render()
})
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
