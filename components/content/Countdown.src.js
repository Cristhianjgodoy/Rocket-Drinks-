
const pad = (v) => String(v).padStart(2, '0');

function Countdown({ target, labels = ['Dias', 'Horas', 'Minutos', 'Segundos'], className = '' }) {
  const end = new Date(target || Date.now() + 1000 * 60 * 60 * 24 * 30).getTime();
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, end - now);
  const vals = [Math.floor(diff / 864e5), Math.floor(diff / 36e5) % 24, Math.floor(diff / 6e4) % 60, Math.floor(diff / 1e3) % 60];
  return (
    <div className={'rd-countdown' + (className ? ' ' + className : '')}>
      {vals.map((v, i) => (
        <div key={i} className="rd-countdown__cell">
          <span className="rd-countdown__num">{pad(v)}</span>
          <span className="rd-ui" style={{ fontSize: 12 }}>{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}
