
function Testimonial({ items = [], autoplay = 6000, className = '' }) {
  const [i, setI] = useState(0);
  const n = items.length;
  // Tempo de leitura proporcional ao tamanho do depoimento (mínimo = autoplay).
  useEffect(() => {
    if (!autoplay || n < 2) return;
    const len = ((items[i] || {}).quote || '').length;
    const t = setTimeout(() => setI((v) => (v + 1) % n), Math.max(autoplay, 3000 + len * 50));
    return () => clearTimeout(t);
  }, [autoplay, n, i]);
  return (
    <div className={className} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 26 }}>
      <span aria-hidden="true" className="rd-script" style={{ color: 'var(--accent)', fontSize: 120, lineHeight: 0.6, height: 50, animation: 'rd-float 6s var(--ease-in-out) infinite' }}>“</span>
      {/* Todos ocupam a mesma célula: a altura é a do maior depoimento, então a página não pula. */}
      <div style={{ display: 'grid', width: '100%', justifyItems: 'center', alignItems: 'center' }}>
        {items.map((it, k) => (
          <div key={k === i ? 'on' + i : k} aria-hidden={k !== i} style={{ gridArea: '1 / 1', display: 'flex', flexDirection: 'column', gap: 26, alignItems: 'center', visibility: k === i ? 'visible' : 'hidden', animation: k === i ? 'rd-fade-up .9s var(--ease-out) both' : 'none' }}>
            <blockquote style={{ margin: 0, maxWidth: 820, font: '400 var(--fs-quote)/var(--lh-quote) var(--font-sans)', textWrap: 'balance' }}>{it.quote}</blockquote>
            <div className="rd-ui" style={{ fontSize: 13, letterSpacing: 1 }}>
              {it.author || ''}{it.role ? ' / ' + it.role : ''}
            </div>
          </div>
        ))}
      </div>
      {n > 1 ? (
        <div style={{ display: 'flex', gap: 10 }}>
          {items.map((_, k) => (
            <button key={k} type="button" aria-label={'Depoimento ' + (k + 1)} onClick={() => setI(k)}
              style={{ width: k === i ? 28 : 8, height: 2, padding: 0, border: 0, cursor: 'pointer', background: k === i ? 'var(--accent)' : 'var(--line)', transition: 'all .5s var(--ease-out)' }} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
