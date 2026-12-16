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
  }

  works.forEach((work,index) => {
    work.setAttribute('aria-haspopup','dialog');
    work.setAttribute('aria-label','Ampliar imagen. ' + work.querySelector('img').alt);
    work.addEventListener('click',event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = work;
      show(index);
      viewer.showModal();
    });
  });
  viewer.querySelector('.prev').addEventListener('click',() => show(current - 1));
  viewer.querySelector('.next').addEventListener('click',() => show(current + 1));
  viewer.querySelector('.close').addEventListener('click',() => viewer.close());
  viewer.addEventListener('click',event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown',event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  viewer.addEventListener('close',() => opener?.focus({preventScroll:true}));
})();
