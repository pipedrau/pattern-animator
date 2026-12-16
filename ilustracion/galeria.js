(() => {
  const viewer = document.querySelector('#viewer');
  if (!viewer.showModal) return;
  const works = [...document.querySelectorAll('.art')];
  const image = viewer.querySelector('.large');
  const counter = viewer.querySelector('.counter');
  const source = viewer.querySelector('.source');
  let current = 0;
  let opener;

  function show(index) {
    current = (index + works.length) % works.length;
    const work = works[current];
    const link = work.closest('figure').querySelector('figcaption a');
    image.src = work.href;
    image.alt = work.querySelector('img').alt;
    source.href = link.href;
    source.querySelector('span').textContent = link.textContent.trim();
    counter.textContent = (current + 1) + ' / ' + works.length;
    // Mantén el enlace de la obra sin añadir un paso al historial por cada flecha.
    if (location.hash !== '#' + work.id) history.replaceState(history.state, '', '#' + work.id);
  }

  function openWork(index) {
    opener = works[index];
    show(index);
    if (!viewer.open) viewer.showModal();
  }

  function closeWork() {
    if (location.hash === '#' + works[current].id) {
      history.replaceState(history.state, '', location.pathname + location.search);
    }
    viewer.close();
  }

  function readLink() {
    const index = works.findIndex(work => location.hash === '#' + work.id);
    if (index >= 0) openWork(index);
    else if (viewer.open) closeWork();
  }

  works.forEach((work,index) => {
    work.setAttribute('aria-haspopup','dialog');
    const label = document.documentElement.lang === 'en' ? 'Enlarge image. ' : 'Ampliar imagen. ';
    work.setAttribute('aria-label',label + work.querySelector('img').alt);
    work.addEventListener('click',event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openWork(index);
    });
  });
  viewer.querySelector('.prev').addEventListener('click',() => show(current - 1));
  viewer.querySelector('.next').addEventListener('click',() => show(current + 1));
  viewer.querySelector('.close').addEventListener('click',closeWork);
  viewer.addEventListener('click',event => {
    if (event.target === viewer) closeWork();
  });
  viewer.addEventListener('cancel',event => {
    event.preventDefault();
    closeWork();
  });
  viewer.addEventListener('keydown',event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  viewer.addEventListener('close',() => {
    if (viewer.open) return;
    opener?.focus({preventScroll:true});
    opener?.scrollIntoView({block:'nearest', behavior:'instant'});
  });
  window.addEventListener('hashchange', readLink);
  readLink();
})();
