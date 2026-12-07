
function PageBanner({ title, image, crumbs = [], height, onNavigate, className = '' }) {
  return (
    <section className={'rd-pbanner' + (className ? ' ' + className : '')} style={height ? { height } : undefined}>
      <div className="rd-pbanner__bg" style={{ backgroundImage: image ? 'url(' + image + ')' : undefined }} />
      <div className="rd-pbanner__in">
        <h1 className="rd-h1" style={{ animation: 'rd-fade-up 1.1s var(--ease-out) both' }}>{title}</h1>
        {crumbs.length ? (
          <div className="rd-ui" style={{ display: 'flex', gap: 10, fontSize: 12, animation: 'rd-fade-up 1.1s var(--ease-out) .15s both' }}>
            {crumbs.map((c, i) => (
              <React.Fragment key={i}>
                {i > 0 ? <span style={{ opacity: .6 }}>/</span> : null}
                {c.href ? <a className="rd-link" style={{ fontSize: 12, padding: 0 }} href={c.href} onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate(c.href); } }}>{c.label}</a> : <span style={{ color: 'var(--accent)' }}>{c.label}</span>}
              </React.Fragment>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
