

function SiteHeader({ logoSrc, logoAlt = 'Rocket Drinks', links = [], ctaLabel = 'Pedir orçamento', ctaHref = '#orcamento', onNavigate, sticky, threshold = 40, position = 'fixed', className = '' }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (sticky !== undefined) return;
    const on = () => setScrolled(window.scrollY > threshold);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [sticky, threshold]);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    const onResize = () => { if (window.innerWidth > 900) setOpen(false); };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    document.documentElement.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize); document.documentElement.style.overflow = ''; };
  }, [open]);
  const isSticky = sticky !== undefined ? sticky : scrolled;
  // fecha o submenu "Páginas" depois do clique (senão ele fica aberto pelo foco/mouse parado em cima)
  const [dropClosed, setDropClosed] = useState(false);
  const go = (e, href) => {
    setOpen(false); setDropClosed(true);
    if (e.currentTarget && e.currentTarget.blur) e.currentTarget.blur();
    if (onNavigate) { e.preventDefault(); onNavigate(href); }
  };
  const flat = links.flatMap((l) => l.children ? l.children : [l]);
  return (
    <header className={'rd-header' + (isSticky ? ' is-sticky' : '') + (open ? ' is-open' : '') + (className ? ' ' + className : '')} style={{ position }}>
      <div className="rd-header__in">
        <a href={links[0] ? links[0].href : '#'} className="rd-header__logo" onClick={(e) => go(e, links[0] ? links[0].href : '#')}>
          {logoSrc ? <img src={logoSrc} alt={logoAlt} /> : <span className="rd-script" style={{ fontSize: 36 }}>{logoAlt}</span>}
        </a>
        <nav className="rd-header__nav">
          {links.map((l) => l.children ? (
            <div className={'rd-dropdown' + (dropClosed ? ' is-closed' : '')} key={l.label} onMouseLeave={() => setDropClosed(false)}>
              <button type="button" className={'rd-link' + (l.active ? ' is-active' : '')}>{l.label}<span className="rd-chev" /></button>
              <div className="rd-dropdown__menu">
                {l.children.map((c) => <a key={c.label} className="rd-link" href={c.href} onClick={(e) => go(e, c.href)}>{c.label}</a>)}
              </div>
            </div>
          ) : (
            <a key={l.label} className={'rd-link' + (l.active ? ' is-active' : '')} href={l.href} onClick={(e) => go(e, l.href)}>{l.label}</a>
          ))}
        </nav>
        <div className="rd-header__cta">
          <Button variant={isSticky && !open ? 'solid' : 'outline'} href={ctaHref}>{ctaLabel}</Button>
          <button type="button" className={'rd-burger' + (open ? ' is-open' : '')} aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
      <nav className={'rd-mnav' + (open ? ' is-open' : '')} aria-hidden={!open}>
        {flat.map((l, i) => (
          <a key={l.label} className={'rd-mnav__link' + (l.active || (typeof location !== 'undefined' && location.hash === l.href) ? ' is-active' : '')} href={l.href} tabIndex={open ? 0 : -1} style={{ transitionDelay: open ? (80 + i * 45) + 'ms' : '0ms' }} onClick={(e) => go(e, l.href)}>{l.label}</a>
        ))}
      </nav>
    </header>
  );
}
