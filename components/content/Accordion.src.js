
function Accordion({ items = [], defaultOpen = 0, multiple = false, className = '' }) {
  const [open, setOpen] = useState(defaultOpen === null || defaultOpen === undefined ? [] : [defaultOpen]);
  const toggle = (i) => setOpen((o) => o.includes(i) ? o.filter((x) => x !== i) : (multiple ? [...o, i] : [i]));
  return (
    <div className={'rd-acc' + (className ? ' ' + className : '')}>
      {items.map((it, i) => {
        const isOpen = open.includes(i);
        return (
          <div key={i} className={'rd-acc__item' + (isOpen ? ' is-open' : '')}>
            <button type="button" className="rd-acc__q" aria-expanded={isOpen} onClick={() => toggle(i)}>
              <span>{it.q}</span><span className="rd-acc__ico" />
            </button>
            <div className="rd-acc__a"><div><p>{it.a}</p></div></div>
          </div>
        );
      })}
    </div>
  );
}
