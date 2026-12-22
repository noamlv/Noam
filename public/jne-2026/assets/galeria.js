(() => {
  const gallery = document.querySelector('.gallery');
  const frames = Array.from(gallery.querySelectorAll('figure'));
  const controls = gallery.querySelector('.controls');
  const pause = controls.querySelector('#pause');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let auto = !reduced.matches;
  let timer;
  let start;

  function schedule() {
    window.clearTimeout(timer);
    pause.classList.toggle('paused', !auto);
    pause.setAttribute('aria-label', auto ? 'Pausar fotografías' : 'Reproducir fotografías');
    if (auto && !document.hidden && frames.length > 1) {
      timer = window.setTimeout(() => move(1), 8000);
    }
  }

  function move(step, manual = false) {
    if (manual) auto = false;
    let next = index;
    do {
      next = (next + step + frames.length) % frames.length;
      const image = frames[next].querySelector('img');
      if (!image.complete || image.naturalWidth > 0) break;
    } while (next !== index);
    index = next;
    frames.forEach((frame, i) => {
      frame.inert = i !== index;
      frame.setAttribute('aria-hidden', String(i !== index));
      frame.classList.toggle('active', i === index);
    });
    const number = String(index + 1).padStart(2, '0');
    controls.querySelector('strong').textContent = number;
    if (manual) {
      gallery.querySelector('#announce').textContent = number + ' de ' + frames.length + '. ' +
        frames[index].querySelector('figcaption').firstChild.textContent;
    }
    schedule();
  }

  controls.hidden = false;
  pause.addEventListener('click', () => { auto = !auto; schedule(); });
  controls.querySelector('#prev').addEventListener('click', () => move(-1, true));
  controls.querySelector('#next').addEventListener('click', () => move(1, true));
  gallery.addEventListener('focusin', e => {
    if (e.target.matches('a')) { auto = false; schedule(); }
  });
  gallery.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      const onCredit = e.target.matches('a');
      move(e.key === 'ArrowRight' ? 1 : -1, true);
      if (onCredit) frames[index].querySelector('a').focus();
    }
  });
  gallery.addEventListener('touchstart', e => { start = e.touches.length === 1 ? e.touches[0] : null; }, {passive:true});
  gallery.addEventListener('touchend', e => {
    if (!start || !e.changedTouches.length) return;
    const end = e.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(end.clientY - start.clientY) * 1.5) {
      move(dx > 0 ? -1 : 1, true);
    }
    start = null;
  }, {passive:true});
  reduced.addEventListener('change', () => { auto = !reduced.matches; schedule(); });
  document.addEventListener('visibilitychange', schedule);
  schedule();
})();
