
function CoverFlow({ images = [], height = 400, autoplay = 3800, className = '' }) {
  const n = images.length;
  const [active, setActive] = useState(n > 2 ? 1 : 0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!autoplay || paused || n < 2) return;
    const t = setInterval(() => setActive((a) => (a + 1) % n), autoplay);
    return () => clearInterval(t);
  }, [autoplay, paused, n]);
  return (
    <div className={'rd-cover' + (className ? ' ' + className : '')} style={{ height }} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {images.map((img, i) => {
        let off = i - active;
        if (off > n / 2) off -= n;
        if (off < -n / 2) off += n;
        const abs = Math.abs(off);
        const tf = 'translateX(calc(-50% + ' + (off * 62) + '%)) translateZ(' + (abs ? -260 : 0) + 'px) rotateY(' + (off * -28) + 'deg)';
        return (
          <div key={i} className="rd-cover__slide" onClick={() => setActive(i)}
            style={{ transform: tf, zIndex: 10 - abs, opacity: abs > 1 ? 0 : 1, visibility: abs > 1 ? 'hidden' : 'visible', filter: abs ? 'brightness(.55) saturate(.8)' : 'none' }}>
            <img src={img.src} alt={img.alt || ''} />
          </div>
        );
      })}
    </div>
  );
}
