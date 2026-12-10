(() => {
  const figure = document.querySelector('.compare');
  const video = figure.querySelector('video');
  const canvas = figure.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const poster = figure.querySelector('.compare-poster');
  const divider = figure.querySelector('.compare-divider');
  const reveal = figure.querySelector('.compare-reveal');
  const seek = figure.querySelector('.compare-seek');
  const play = figure.querySelector('.compare-play');
  const clock = figure.querySelector('.compare-clock');
  const status = figure.querySelector('.compare-status');
  let loaded = false, initialTime = 8, raf = 0;
  function draw(source = video.readyState >= 2 ? video : poster) {
    const sw = source.videoWidth || source.naturalWidth;
    const sh = source.videoHeight || source.naturalHeight;
    if (!sw || !sh) return;
    const w = canvas.width, h = canvas.height;
    const split = Math.round(w * Number(reveal.value) / 100);
    const qp = sw / 2, qh = sh / 2;
    ctx.drawImage(source, 0, 0, qp, qh, 0, 0, w, h);
    if (split < w) {
      const f = split / w;
      ctx.drawImage(source, qp * (1 + f), 0, qp * (1 - f), qh, split, 0, w - split, h);
    }
  }
  function updateSplit() {
    divider.style.left = reveal.value + '%';
    reveal.setAttribute('aria-valuetext', reveal.value + '% M0, ' + (100 - Number(reveal.value)) + '% M1');
    draw();
  }
  function updateTime() {
    const now = loaded ? video.currentTime : initialTime;
    const max = Number.isFinite(video.duration) ? video.duration : 20;
    seek.max = max;
    seek.value = now;
    clock.textContent = now.toFixed(1) + ' / ' + max.toFixed(1) + ' s';
    seek.setAttribute('aria-valuetext', now.toFixed(1) + ' seconds');
  }
  function animate() {
    draw();
    updateTime();
    if (!video.paused && !video.ended) raf = requestAnimationFrame(animate);
  }
  function load() {
    if (loaded) return;
    loaded = true;
    const queued = () => { video.currentTime = Math.min(video.duration, initialTime); };
    video.addEventListener('loadedmetadata', queued, {once:true});
    video.src = video.dataset.source;
  }
  async function start() {
    load();
    status.textContent = '';
    try { await video.play(); }
    catch { status.textContent = 'The comparison could not play. Use the original video below.'; }
  }
  reveal.addEventListener('input', updateSplit);
  play.addEventListener('click', () => video.paused ? start() : video.pause());
  figure.querySelector('.compare-restart').addEventListener('click', () => {
    initialTime = 0;
    if (video.readyState >= 1) video.currentTime = 0;
    start();
  });
  seek.addEventListener('input', () => {
    initialTime = Number(seek.value);
    if (!loaded) load();
    else if (video.readyState >= 1) video.currentTime = initialTime;
  });
  video.addEventListener('play', () => {
    play.textContent = 'Pause';
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(animate);
  });
  for (const evt of ['pause','ended']) video.addEventListener(evt, () => {
    play.textContent = 'Play';
    cancelAnimationFrame(raf);
    draw();
    updateTime();
  });
  for (const evt of ['seeked','loadeddata']) video.addEventListener(evt, () => { draw(); updateTime(); });
  video.addEventListener('error', () => {
    status.textContent = 'The comparison video could not load. Use the original video below.';
  });
  if (poster.complete) updateSplit(); else poster.addEventListener('load', updateSplit, {once:true});
  updateTime();
  figure.hidden = false;
})();
