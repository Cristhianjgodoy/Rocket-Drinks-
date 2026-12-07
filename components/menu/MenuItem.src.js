
function MenuItem({ name, price, description, className = '' }) {
  return (
    <div className={'rd-menu-item' + (className ? ' ' + className : '')}>
      <div className="rd-menu-item__row">
        <span className="rd-menu-item__name">{name}</span>
        {price ? <><span className="rd-menu-item__dots" /><span className="rd-menu-item__price">{price}</span></> : null}
      </div>
      {description ? <p className="rd-menu-item__desc">{description}</p> : null}
    </div>
  );
}
