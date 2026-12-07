/* Motion helpers for the website kit: parallax loop, Photo, custom cursor, preloader, page wipe. */
const { useState: useStateFx, useEffect: useEffectFx, useRef: useRefFx } = React;

const pxSet = new Set();
let pxRaf = 0;
function pxTick() {
  pxRaf = 0;
  const vh = window.innerHeight;
  pxSet.forEach((it) => {
    const host = it.el.parentElement || it.el;
    const r = host.getBoundingClientRect();
    if (r.bottom < -200 || r.top > vh + 200) return;
    const c = r.top + r.height / 2 - vh / 2;
    it.el.style.transform = 'translate3d(0,' + (-c * it.speed).toFixed(1) + 'px,0)' + (it.scale ? ' scale(' + it.scale + ')' : '');
  });
}
function pxRequest() { if (!pxRaf) pxRaf = requestAnimationFrame(pxTick); }
window.addEventListener('scroll', pxRequest, { passive: true });
window.addEventListener('resize', pxRequest);

function useParallax(speed, scale) {
  const ref = useRefFx(null);
  useEffectFx(() => {
    if (!ref.current || !speed) return;
    const it = { el: ref.current, speed, scale };
    pxSet.add(it); pxRequest();
    return () => { pxSet.delete(it); };
  }, [speed, scale]);
  return ref;
}

/* Photo: square-cornered image with optional reveal, parallax and hover zoom. */
function Photo({ src, ratio, height, parallax = 0, reveal = 'clip', delay = 0, hover = true, position = 'center', style, className = '' }) {
  const { Reveal } = window.RocketDrinksDesignSystem_3dd082;
  const pref = useParallax(parallax, parallax ? 1.18 : 0);
  const frame = (
    <div className={'rd-frame' + (hover ? ' rd-hoverzoom' : '')} style={{ aspectRatio: ratio, height, width: '100%' }}>
      <div ref={pref} style={{ position: 'absolute', inset: 0 }}>
        <img className="px-img" src={src} alt="" loading="lazy" style={{ objectPosition: position }} />
      </div>
    </div>
  );
  if (!reveal) return <div className={className} style={style}>{frame}</div>;
  return <Reveal effect={reveal} delay={delay} className={className} style={style}>{frame}</Reveal>;
}

/* Floating element that drifts with scroll (for photos that "bleed" past cards). */
function Drift({ speed = 0.06, children, style, className }) {
  const ref = useParallax(speed);
  return <div ref={ref} className={className} style={style}>{children}</div>;
}

function Cursor() {
  const dot = useRefFx(null), ring = useRefFx(null);
  const [on, setOn] = useStateFx(false);
  useEffectFx(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    let x = -100, y = -100, rx = -100, ry = -100, raf;
    const move = (e) => {
      x = e.clientX; y = e.clientY; setOn(true);
      const t = e.target.closest && e.target.closest('a,button,.rd-card,.rd-gallery__cell,.rd-cover__slide');
      ring.current && ring.current.classList.toggle('is-hot', !!t);
    };
    const loop = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      if (dot.current) dot.current.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
      if (ring.current) ring.current.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('mousemove', move);
    loop();
    return () => { window.removeEventListener('mousemove', move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div aria-hidden="true" style={{ opacity: on ? 1 : 0, transition: 'opacity .4s' }}>
      <div ref={ring} className="fx-ring"><span /></div>
      <div ref={dot} className="fx-dot" />
    </div>
  );
}

function Preloader({ onDone }) {
  const [out, setOut] = useStateFx(false);
  useEffectFx(() => {
    const a = setTimeout(() => setOut(true), 1500);
    const b = setTimeout(() => onDone && onDone(), 2300);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  return (
    <div className={'fx-preloader' + (out ? ' is-out' : '')}>
      <img src={window.RD.logoCopper} alt="Rocket Drinks" />
      <div className="fx-preloader__bar"><span /></div>
    </div>
  );
}

function PageWipe({ phase }) {
  return <div className={'fx-wipe' + (phase ? ' is-' + phase : '')} aria-hidden="true" />;
}

Object.assign(window, { useParallax, Photo, Drift, Cursor, Preloader, PageWipe });
