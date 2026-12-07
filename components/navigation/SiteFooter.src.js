
function Col({ data, variant }) {
  if (!data) return <div />;
  return (
    <div className={'rd-footer__col' + (variant ? ' rd-footer__col--' + variant : '')}>
      {data.title ? <h3 className="rd-h3">{data.title}</h3> : null}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 'var(--fs-small)' }}>
        {(data.lines || []).map((ln, i) => <span key={i}>{ln}</span>)}
      </div>
    </div>
  );
}

function SiteFooter({ logoSrc, logoAlt = 'Rocket Drinks', left, center, right, copyright, className = '' }) {
  return (
    <footer className={'rd-footer' + (className ? ' ' + className : '')}>
      <div className="rd-container">
        <div className="rd-footer__grid">
          <Col data={left} />
          <div className="rd-footer__col rd-footer__col--mid">
            {logoSrc ? <img src={logoSrc} alt={logoAlt} style={{ width: 96, height: 96, marginBottom: 12 }} /> : null}
            {center && center.title ? <h3 className="rd-h3">{center.title}</h3> : null}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 'var(--fs-small)' }}>
              {((center && center.lines) || []).map((ln, i) => <span key={i}>{ln}</span>)}
            </div>
          </div>
          <Col data={right} variant="end" />
        </div>
        {copyright ? <div className="rd-footer__copy">{copyright}</div> : null}
      </div>
    </footer>
  );
}
