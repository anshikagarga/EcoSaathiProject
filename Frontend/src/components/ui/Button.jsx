import './Button.css';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  type = 'button',
  className = '',
  ...props
}) => {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`eco-btn eco-btn--${variant} eco-btn--${size} ${loading ? 'eco-btn--loading' : ''} ${className}`.trim()}
      {...props}
    >
      {loading && <span className="eco-btn-spinner" aria-hidden="true" />}
      <span className="eco-btn-label">{children}</span>
    </button>
  );
};

export default Button;
