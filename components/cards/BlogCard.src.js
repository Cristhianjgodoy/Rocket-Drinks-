
function BlogCard({ image, date, title, ratio = '410/330', onClick, className = '' }) {
  return (
    <article className={'rd-card rd-hoverzoom' + (className ? ' ' + className : '')} onClick={onClick}>
      <div className="rd-frame" style={{ aspectRatio: ratio }}>
        {image ? <img src={image} alt={title} loading="lazy" /> : null}
        {date ? <span className="rd-card__date">{date}</span> : null}
      </div>
      <h3 className="rd-card__title rd-card__title--clip">{title}</h3>
    </article>
  );
}
