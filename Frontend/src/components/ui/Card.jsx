import './Card.css';

const Card = ({
  children,
  hoverable = false,
  padding = 'md',
  className = '',
  ...props
}) => {
  return (
    <div
      className={`eco-card eco-card--pad-${padding} ${hoverable ? 'eco-card--hoverable' : ''} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
