const menu = document.querySelector('#menu');
const menuLabels = document.documentElement.lang === 'en' ? ['Open menu','Close menu'] : ['Abrir menú','Cerrar menú'];
function setMenu(open) {
  menu.setAttribute('aria-expanded', open);
  menu.setAttribute('aria-label', menuLabels[Number(open)]);
}
menu.addEventListener('click', event => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  setMenu(open);
  if (open && event.detail === 0) document.querySelector('#nav a').focus();
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.top')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(min-width:901px)').addEventListener('change', () => setMenu(false));
