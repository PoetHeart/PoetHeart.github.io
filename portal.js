(() => {
  const sky = startSky(document.querySelector('#sky'));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = document.querySelector('#motion-toggle');
  let paused = false, en = false;
  try {
    paused = localStorage.getItem('alec-still') === 'yes';
    en = localStorage.getItem('alec-lang') === 'en';
  } catch {}
  const labels = {
    brandSub: 'Alec’s Notes', works: 'Projects', learn: 'Study',
    langBtn: '中文', heroEpithet: 'Independent developer · macOS & AI agents',
    heroManifesto: 'I’m a master’s student at Lingnan University in Hong Kong. I build Mac apps in Swift and AI teammates in Python and C#. Two of my projects help me read English documents and keep my Stardew Valley farm running while I explore the mines.'
  };
  const copy = [...document.querySelectorAll('[data-i18n]')].map(el => [el,el.textContent,labels[el.dataset.i18n]]);
  const art = document.querySelector('.hero-art-backdrop'), alt = art.getAttribute('aria-label');
  function render() {
    const still = paused || reduce.matches;
    document.documentElement.lang = en ? 'en' : 'zh-CN';
    document.documentElement.toggleAttribute('data-still',still);
    for (const [el,zh,eng] of copy) el.textContent = en && eng ? eng : zh;
    art.setAttribute('aria-label', en ? 'A train crosses the clouds above a mountain city at sunrise' : alt);
    toggle.title = en ? (still ? 'Play animations' : 'Pause animations') : (still ? '播放动效' : '暂停动效');
    toggle.setAttribute('aria-label',toggle.title);
    sky(still);
  }
  document.querySelector('#lang-toggle').onclick = () => {
    en = !en;
    try { localStorage.setItem('alec-lang',en ? 'en' : 'zh'); } catch {}
    render();
  };
  toggle.onclick = () => {
    paused = !paused;
    try { localStorage.setItem('alec-still',paused ? 'yes' : 'no'); } catch {}
    render();
  };
  reduce.addEventListener('change',render);
  render();
})();
