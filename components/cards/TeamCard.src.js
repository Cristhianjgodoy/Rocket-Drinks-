
function TeamCard({ image, name, role, ratio = '302/421', className = '' }) {
  return (
    <article className={'rd-card rd-card--center rd-hoverzoom' + (className ? ' ' + className : '')} style={{ gap: 14 }}>
      <div className="rd-frame" style={{ aspectRatio: ratio }}>
        {image ? <img src={image} alt={name} loading="lazy" /> : null}
      </div>
      <h3 className="rd-card__title">{name}</h3>
      {role ? <p className="rd-card__meta" style={{ marginTop: -6, color: 'var(--text-subtle)' }}>{role}</p> : null}
    </article>
  );
}
