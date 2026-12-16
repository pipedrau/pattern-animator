const $ = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
const english = document.documentElement.lang === 'en';

const bogota = new Intl.DateTimeFormat('es-CO', {
  timeZone:'America/Bogota', hour:'2-digit', minute:'2-digit', hourCycle:'h23'
});
function updateTime() {
  const clock = $('#hora');
  clock.textContent = clock.dateTime = bogota.format(new Date());
  clock.setAttribute('aria-label', (english ? 'Medellín time, ' : 'Hora de Medellín, ') + clock.textContent);
}
updateTime();
setInterval(updateTime, 15000);

all('[data-copy]').forEach(button => {
  let timer;
  const label = button.querySelector('span');
  const initialLabel = label.textContent;
  button.addEventListener('click', async () => {
    const address = $('#email').textContent;
    try {
      await navigator.clipboard.writeText(address);
      label.textContent = english ? 'Copied!' : '¡Copiado!';
      $('#feedback').textContent = (english ? 'Copied ' : 'Se copió ') + address;
      clearTimeout(timer);
      timer = setTimeout(() => {
        label.textContent = initialLabel;
        $('#feedback').textContent = '';
      }, 2300);
    } catch {
      const range = document.createRange();
      range.selectNodeContents($('#email'));
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      $('#email').focus();
      $('#feedback').textContent = english ? 'Copy the selected email address.' : 'Copia el correo seleccionado.';
    }
  });
});

// Motivo estático de órbitas inspirado en la cabecera del CV en inglés.
for (let i = 0; i <= 24; i++) {
  const t = i / 24;
  const ring = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
  const x = 57 + 286*t;
  ring.setAttribute('cx', x);
  ring.setAttribute('cy', 82);
  ring.setAttribute('rx', 42);
  ring.setAttribute('ry', 76);
  ring.setAttribute('transform', 'rotate(' + (25 + 130*t) + ' ' + x + ' 82)');
  $('#coil').append(ring);
}

// Las dos filas con grabaciones muestran el clip al explorar con puntero o teclado.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
all('.cover video').forEach(clip => {
  const link = clip.closest('a');
  function updatePreview() {
    if (!reduceMotion.matches && !document.hidden && link.matches(':hover, :focus-visible')) {
      clip.play().catch(() => {});
    } else {
      clip.pause();
      clip.classList.remove('playing');
    }
  }
  clip.addEventListener('playing', () => clip.classList.add('playing'));
  link.addEventListener('mouseenter', updatePreview);
  link.addEventListener('mouseleave', updatePreview);
  link.addEventListener('focus', updatePreview);
  link.addEventListener('blur', updatePreview);
  reduceMotion.addEventListener('change', updatePreview);
  document.addEventListener('visibilitychange', updatePreview);
});
