
function Run({ items, outline }) {
  return items.map((it, i) => (
    <div className="rd-marquee__item" key={i}>
      <span className={'rd-marquee__word' + (outline ? ' rd-marquee__word--outline' : '')}>{it.word}</span>
      {it.image ? <img className="rd-marquee__thumb" src={it.image} alt="" /> : null}
    </div>
  ));
}

function Marquee({ items = [], direction = 'left', duration = 40, outline = false, className = '' }) {
  return (
    <div className={'rd-marquee' + (direction === 'right' ? ' rd-marquee--right' : '') + (className ? ' ' + className : '')} style={{ '--rd-marquee-dur': duration + 's' }}>
      <div className="rd-marquee__track">
        <Run items={items} outline={outline} />
        <Run items={items} outline={outline} />
      </div>
    </div>
  );
}
