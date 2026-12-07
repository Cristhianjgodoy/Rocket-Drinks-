
/* One shared watcher for every Reveal: scroll listener + light polling (robust in iframes/embeds). */
const rdRevealSet = new Set();
let rdRevealTimer = 0;
function rdRevealCheck() {
  const vh = window.innerHeight || 800;
  rdRevealSet.forEach((it) => {
    const r = it.el.getBoundingClientRect();
    const visible = r.top < vh * (1 - it.margin) && r.bottom > 0;
    if (visible) { it.show(); if (it.once) rdRevealSet.delete(it); }
    else if (!it.once) it.hide();
  });
  if (!rdRevealSet.size && rdRevealTimer) {
    clearInterval(rdRevealTimer); rdRevealTimer = 0;
    window.removeEventListener('scroll', rdRevealCheck);
  }
}
function rdRevealWatch(it) {
  rdRevealSet.add(it);
  if (!rdRevealTimer) {
    rdRevealTimer = setInterval(rdRevealCheck, 250);
    window.addEventListener('scroll', rdRevealCheck, { passive: true });
  }
  setTimeout(rdRevealCheck, 30);
  return () => rdRevealSet.delete(it);
}

function Reveal({ as = 'div', effect = 'up', delay = 0, once = true, threshold = 0.06, className = '', style, children, ...rest }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    return rdRevealWatch({ el: ref.current, once, margin: threshold, show: () => setInView(true), hide: () => setInView(false) });
  }, [once, threshold]);
  const Tag = as;
  const cls = ['rd-reveal', effect !== 'up' ? 'rd-reveal--' + effect : '', inView ? 'is-in' : '', className].filter(Boolean).join(' ');
  return <Tag ref={ref} className={cls} style={{ transitionDelay: delay ? delay + 'ms' : undefined, ...style }} {...rest}>{children}</Tag>;
}
