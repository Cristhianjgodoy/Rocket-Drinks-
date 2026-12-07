
function BackToTop({ showAfter = 400, always = false, position = 'fixed' }) {
  const [show, setShow] = useState(always);
  useEffect(() => {
    if (always) return;
    const on = () => setShow(window.scrollY > showAfter);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [always, showAfter]);
  return (
    <button type="button" aria-label="Voltar ao topo" className="rd-totop"
      style={{ position, opacity: show ? 1 : 0, pointerEvents: show ? 'auto' : 'none' }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <span className="rd-chev" />
    </button>
  );
}
