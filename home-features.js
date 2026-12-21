(() => {
  const band = document.querySelector('.campuses');
  if (!band) return;
  const button = band.querySelector('.campus-toggle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches;
  function update() {
    band.classList.toggle('is-paused', paused);
    button.setAttribute('aria-label', paused ? '대학 로고 이동 재생' : '대학 로고 이동 일시정지');
  }
  band.querySelectorAll('.campus-group').forEach(group => {
    const copy = group.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    group.after(copy);
  });
  button.addEventListener('click', () => {
    paused = !paused;
    update();
  });
  reduced.addEventListener('change', () => {
    paused = reduced.matches;
    update();
  });
  update();
  button.hidden = false;
  band.classList.add('is-ready');
})();
