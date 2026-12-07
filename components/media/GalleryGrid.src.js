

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
  const Cell = reveal ? Reveal : 'div';
  return (
    <>
      <div className={'rd-gallery' + (className ? ' ' + className : '')} style={{ gridTemplateColumns: 'repeat(' + columns + ',minmax(0,1fr))', gap }}>
        {images.map((img, i) => (
          <Cell key={i} effect="zoom" delay={(i % columns) * 120} className="rd-gallery__cell rd-hoverzoom" onClick={() => setOpen(i)}>
            <div className="rd-frame"><img src={img.src} alt={img.alt || ''} loading="lazy" /></div>
          </Cell>
        ))}
      </div>
      {open >= 0 ? (
        <div className="rd-lightbox" onClick={() => setOpen(-1)}>
          <img key={open} src={images[open].src} alt={images[open].alt || ''} style={{ animation: 'rd-fade-up .6s var(--ease-out) both' }} />
        </div>
      ) : null}
    </>
  );
}
