

function PricingCard({ name, description, price, period, features = [], ctaLabel = 'Pedir orçamento', ctaHref, onCta, featured = false, className = '' }) {
  return (
    <article className={'rd-price' + (featured ? ' rd-price--featured' : '') + (className ? ' ' + className : '')}>
      <div className="rd-price__head">
        <h3 className="rd-h2" style={{ fontSize: 40, lineHeight: '44px' }}>{name}</h3>
        {description ? <p className="rd-meta" style={{ margin: 0, textAlign: 'center', textTransform: 'none', letterSpacing: 0, fontSize: 14 }}>{description}</p> : null}
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 12 }}>
          <span style={{ font: '400 34px/1 var(--font-sans)' }}>{price}</span>
          {period ? <span className="rd-meta">{period}</span> : null}
        </div>
      </div>
      <ul className="rd-price__list">
        {features.map((f, i) => <li key={i}>{f}</li>)}
      </ul>
      <div className="rd-price__foot">
        <Button variant={featured ? 'sage' : 'outline'} href={ctaHref} onClick={onCta}>{ctaLabel}</Button>
      </div>
    </article>
  );
}
