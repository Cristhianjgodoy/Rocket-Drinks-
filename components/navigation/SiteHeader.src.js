

function SiteHeader({ logoSrc, logoAlt = 'Rocket Drinks', links = [], ctaLabel = 'Pedir orçamento', ctaHref = '#orcamento', onNavigate, sticky, threshold = 40, position = 'fixed', className = '' }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (sticky !== undefined) return;
    const on = () => setScrolled(window.scrollY > threshold);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [sticky, threshold]);
  const isSticky = sticky !== undefined ? sticky : scrolled;
  const go = (e, href) => { if (onNavigate) { e.preventDefault(); onNavigate(href); } };
  return (
    <header className={'rd-header' + (isSticky ? ' is-sticky' : '') + (className ? ' ' + className : '')} style={{ position }}>
      <div className="rd-header__in">
        <a href={links[0] ? links[0].href : '#'} className="rd-header__logo" onClick={(e) => go(e, links[0] ? links[0].href : '#')}>
          {logoSrc ? <img src={logoSrc} alt={logoAlt} /> : <span className="rd-script" style={{ fontSize: 36 }}>{logoAlt}</span>}
        </a>
        <nav className="rd-header__nav">
          {links.map((l) => l.children ? (
            <div className="rd-dropdown" key={l.label}>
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
          <Button variant={isSticky ? 'solid' : 'outline'} href={ctaHref}>{ctaLabel}</Button>
        </div>
      </div>
    </header>
  );
}
