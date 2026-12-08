

function GalleryGrid({ images = [], columns = 3, gap = 30, reveal = true, className = '' }) {
  const [open, setOpen] = useState(-1);
  useEffect(() => {
    if (open < 0) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(-1);
      if (e.key === 'ArrowRight') setOpen((o) => (o + 1) % images.length);
      if (e.key === 'ArrowLeft') setOpen((o) => (o - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, images.length]);
  const touch = useRef(null);
  const step = (d) => setOpen((o) => (o + d + images.length) % images.length);
  const Cell = reveal ? Reveal : 'div';
  return (
    <>
      <div className={'rd-gallery' + (className ? ' ' + className : '')} style={{ '--rd-cols': columns, '--rd-gap': gap + 'px' }}>
        {images.map((img, i) => (
          <Cell key={i} effect="zoom" delay={(i % columns) * 120} className="rd-gallery__cell rd-hoverzoom" onClick={() => setOpen(i)}>
            <div className="rd-frame"><img src={img.src} alt={img.alt || ''} loading="lazy" /></div>
          </Cell>
        ))}
      </div>
      {open >= 0 ? ReactDOM.createPortal(
        <div className="rd-lightbox" onClick={() => setOpen(-1)}
          onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - (touch.current ?? 0); touch.current = null; if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1); }}>
          <img key={open} src={images[open].full || images[open].src} alt={images[open].alt || ''} style={{ animation: 'rd-fade-up .6s var(--ease-out) both' }} onClick={(e) => e.stopPropagation()} />
          {images.length > 1 ? <>
            <button type="button" className="rd-lightbox__nav rd-lightbox__nav--prev" aria-label="Foto anterior" onClick={(e) => { e.stopPropagation(); step(-1); }}><span className="rd-chev" /></button>
            <button type="button" className="rd-lightbox__nav rd-lightbox__nav--next" aria-label="Próxima foto" onClick={(e) => { e.stopPropagation(); step(1); }}><span className="rd-chev" /></button>
          </> : null}
          <button type="button" className="rd-lightbox__close" aria-label="Fechar" onClick={(e) => { e.stopPropagation(); setOpen(-1); }}>×</button>
          <div className="rd-lightbox__count">{open + 1} / {images.length}</div>
        </div>, document.body
      ) : null}
    </>
  );
}
