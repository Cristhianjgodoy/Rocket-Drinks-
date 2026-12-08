
const SIZES = { hero: 'var(--fs-hero)', xl: 'min(90px, 16vw)', lg: '64px', md: 'var(--fs-h2)' };

function Letters({ text, start, animate }) {
  if (!animate) return text;
  return String(text).split('').map((ch, i) => (
    <span key={i} style={{ display: 'inline-block', whiteSpace: 'pre', animation: 'rd-fade-up 1s var(--ease-out) both', animationDelay: (start + i * 55) + 'ms' }}>{ch}</span>
  ));
}

function ScriptHeading({ script, text, size = 'hero', as = 'h1', align = 'center', animate = false, delay = 0, className = '', style }) {
  const Tag = as;
  const fs = SIZES[size] || size;
  const justify = align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center';
  const scriptLen = script ? String(script).length : 0;
  return (
    <Tag className={className} style={{ margin: 0, color: 'var(--text)', font: '400 ' + fs + '/1 var(--font-sans)', display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: justify, columnGap: '0.24em', textAlign: align, ...style }}>
      {script ? <span className="rd-script" style={{ fontSize: '1.22em', lineHeight: 0.9, letterSpacing: '-0.01em' }}><Letters text={script} start={delay} animate={animate} /></span> : null}
      {text ? <span style={{ letterSpacing: '-0.01em' }}><Letters text={text} start={delay + scriptLen * 55 + 120} animate={animate} /></span> : null}
    </Tag>
  );
}
