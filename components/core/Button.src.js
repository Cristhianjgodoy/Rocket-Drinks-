
function Button({ variant = 'outline', size = 'md', href, block = false, disabled = false, className = '', children, ...rest }) {
  const cls = ['rd-btn',
    variant !== 'outline' ? 'rd-btn--' + variant : '',
    size !== 'md' ? 'rd-btn--' + size : '',
    block ? 'rd-btn--block' : '',
    disabled ? 'rd-btn--disabled' : '',
    className].filter(Boolean).join(' ');
  if (href) {
    return <a className={cls} href={href} aria-disabled={disabled || undefined} {...rest}>{children}</a>;
  }
  return <button type="button" className={cls} disabled={disabled} {...rest}>{children}</button>;
}
