import './Badge.css';

const Badge = ({
  children,
  variant = 'neutral',
  className = '',
  ...props
}) => {
  return (
    <span
      className={`eco-badge eco-badge--${variant} ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
};

export default Badge;
