const slider = document.querySelector('#cut')
const seconds = t => t.toFixed(2).replace('.', ',') + ' с'
function render() {
  const end = Number(slider.value)
  document.querySelector('#end').value = seconds(end)
  document.querySelector('.track').style.setProperty('--pos', end / 15 * 100 + '%')
  slider.setAttribute('aria-valuetext', seconds(end))
  document.querySelector('#note').textContent = end <= 10.73
    ? 'Взгляд в камеру остался за кадром. Продлите ролик.'
    : end <= 13.17
      ? 'На взгляд остаётся ' + seconds(end - 10.73) + '. Новая фраза не попадает в кадр.'
      : 'В кадре уже есть начало следующей фразы. Сдвиньте обрезку на ' + seconds(end - 13.17) + ' влево.'
}
slider.addEventListener('input', render)
document.querySelector('#reset').addEventListener('click', () => { slider.value = '13.17'; render() })
render()
