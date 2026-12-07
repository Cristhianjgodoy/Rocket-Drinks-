

function SectionHeading({ title, children, align = 'center', as = 'h2', reveal = true, maxWidth = 640, className = '', style }) {
  const Tag = as;
  const Wrap = reveal ? Reveal : 'div';
  const items = align === 'center' ? 'center' : 'flex-start';
  return (
    <Wrap className={className} style={{ display: 'flex', flexDirection: 'column', gap: 24, alignItems: items, textAlign: align, ...style }}>
      <Tag className="rd-h2" style={{ maxWidth: align === 'center' ? 760 : 620 }}>{title}</Tag>
      {children ? <div className="rd-body" style={{ maxWidth, textTransform: 'none' }}>{children}</div> : null}
    </Wrap>
  );
}
