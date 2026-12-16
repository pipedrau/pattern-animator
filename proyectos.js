// El HTML contiene los medios, los textos y sus enlaces. Cada visor maneja su propia selección.
const cases = [...document.querySelectorAll('.case')];
const projectLinks = document.querySelectorAll('.jump a');
const projectSelect = document.querySelector('.mobile-jump select');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const zoom = document.querySelector('#zoom');
const bar = document.querySelector('.case-bar');

function syncIndex() {
  const target = bar.offsetHeight + (innerHeight - bar.offsetHeight) * .44;
  const end = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight;
  const current = end ? cases.at(-1) : cases.find(section => section.getBoundingClientRect().bottom > target) ?? cases[0];
  if (current.id === projectSelect.value && document.querySelector('.jump [aria-current]')?.hash === '#' + current.id) return;
  projectSelect.value = current.id;
  projectLinks.forEach(link => {
    if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
projectSelect.addEventListener('change', () => {
  const section = document.getElementById(projectSelect.value);
  if (location.hash === '#' + section.id) section.scrollIntoView();
  else location.hash = section.id;
});
window.addEventListener('scroll', syncIndex, {passive:true});
window.addEventListener('resize', syncIndex);
window.addEventListener('pageshow', syncIndex);

// Los clips solo arrancan si el visor está a la vista. Se preservan las pausas manuales.
const inView = new Set();
const pausedByUser = new WeakSet();
const videos = document.querySelectorAll('.stage video');
function visible(video) {
  return !video.hidden && inView.has(video.parentElement) && !document.hidden && !zoom.open;
}
function updatePlayback() {
  videos.forEach(video => {
    if (!visible(video)) {
      video.pause();
    } else if (!reduce.matches && !pausedByUser.has(video) && video.paused) {
      // Los controles nativos quedan disponibles si el navegador impide la reproducción.
      video.play().catch(() => {});
    }
  });
}
videos.forEach(video => {
  video.muted = true;
  video.addEventListener('play', () => pausedByUser.delete(video));
  video.addEventListener('pause', () => {
    if (visible(video) && !reduce.matches && video.paused) pausedByUser.add(video);
  });
});
const viewport = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting && entry.intersectionRatio >= .25) inView.add(entry.target);
    else inView.delete(entry.target);
  }
  updatePlayback();
}, {threshold:[0,.25], rootMargin:'-70px 0px 0px 0px'});
reduce.addEventListener('change', () => {
  if (reduce.matches) videos.forEach(video => video.pause());
  else updatePlayback();
});
document.addEventListener('visibilitychange', updatePlayback);
window.addEventListener('pageshow', updatePlayback);
zoom.addEventListener('close', updatePlayback);
zoom.addEventListener('click', () => zoom.close());

function gallery(figure) {
  const stage = figure.querySelector('.stage');
  const media = [...stage.children];
  let index = 0;
  figure.append(document.querySelector('#gallery-controls').content.cloneNode(true));
  const expand = figure.querySelector('.expand');
  const strip = figure.querySelector('.thumbs');
  const counter = figure.querySelector('.counter');
  const caption = figure.querySelector('figcaption');
  stage.append(expand);
  const names = media.map(item => item.alt || item.getAttribute('aria-label'));

  function show(n) {
    index = (n + media.length) % media.length;
    media.forEach((item,i) => {
      item.hidden = index !== i;
      strip.children[i].setAttribute('aria-pressed', index === i);
    });
    expand.hidden = media[index] instanceof HTMLVideoElement;
    counter.textContent = (index+1) + ' / ' + media.length;
    caption.textContent = counter.textContent + ' · ' + names[index];
    updatePlayback();
  }

  function enlarge() {
    const image = zoom.querySelector('img');
    image.src = media[index].src;
    image.alt = names[index];
    zoom.showModal();
    zoom.scrollLeft = 0;
    updatePlayback();
  }

  media.forEach((item,i) => {
    const thumb = document.createElement('button');
    const isVideo = item instanceof HTMLVideoElement;
    if (isVideo) thumb.className = 'clip';
    else item.addEventListener('click', enlarge);
    const label = document.documentElement.lang === 'en' ? 'Screenshot, ' : 'Captura, ';
    thumb.setAttribute('aria-label', (isVideo ? 'Video, ' : label) + names[i]);
    thumb.title = names[i];
    const poster = new Image();
    poster.loading = 'lazy';
    poster.alt = '';
    poster.src = isVideo ? item.poster : item.src;
    thumb.append(poster);
    thumb.addEventListener('click', () => show(i));
    strip.append(thumb);
  });
  figure.querySelector('.prev').addEventListener('click', () => show(index-1));
  figure.querySelector('.next').addEventListener('click', () => show(index+1));
  // WebKit no siempre deja el foco en el botón tras un clic con el ratón.
  figure.querySelector('.media-bar').addEventListener('click', event => {
    event.target.closest('button')?.focus({preventScroll:true});
  });
  expand.addEventListener('click', enlarge);
  figure.addEventListener('keydown', event => {
    if (event.target instanceof HTMLVideoElement || event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    show(index + (event.key === 'ArrowRight' ? 1 : -1));
    strip.children[index].focus({preventScroll:true});
  });
  show(0);
  if (stage.querySelector('video')) viewport.observe(stage);
}

document.querySelectorAll('.gallery').forEach(gallery);
syncIndex();
