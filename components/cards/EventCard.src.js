
function EventCard({ image, title, lines = [], ratio = '390/500', onClick, className = '' }) {
  return (
    <article className={'rd-card rd-card--center rd-hoverzoom' + (className ? ' ' + className : '')} onClick={onClick}>
      <div className="rd-frame" style={{ aspectRatio: ratio }}>
        {image ? <img src={image} alt={title} loading="lazy" /> : null}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <h3 className="rd-card__title">{title}</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {lines.map((ln, i) => <p key={i} className="rd-card__meta">{ln}</p>)}
        </div>
      </div>
    </article>
  );
}
