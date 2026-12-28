const stage = document.querySelector('.drink-stage');
const display = stage.querySelector('.drink-display');
const picker = stage.querySelector('.drink-picker');
const buttons = Array.from(picker.querySelectorAll('button'));
const photos = Array.from(display.querySelectorAll('img'));

picker.hidden = false;

function selectDrink(index) {
  stage.dataset.drink = String(index);

  photos.forEach((photo, photoIndex) => {
    photo.hidden = index !== photoIndex;
  });

  buttons.forEach((button, buttonIndex) => {
    button.setAttribute('aria-pressed', String(index === buttonIndex));
  });
}

buttons.forEach((button, index) => {
  button.addEventListener('click', () => selectDrink(index));
});

let start;
display.addEventListener('touchstart', event => {
  start = event.touches.length === 1 ? event.touches[0] : undefined;
}, { passive: true });
display.addEventListener('touchcancel', () => { start = undefined; });
display.addEventListener('touchend', event => {
  if (!start) return;
  const end = event.changedTouches[0];
  const dx = end.clientX - start.clientX;
  const dy = end.clientY - start.clientY;
  start = undefined;
  if (Math.abs(dx) < 50 || Math.abs(dx) <= Math.abs(dy)) return;

  const current = Number(stage.dataset.drink);
  const step = dx < 0 ? 1 : -1;
  selectDrink((current + step + photos.length) % photos.length);
}, { passive: true });
