import './SectionHeader.css';

const SectionHeader = ({
  subtitle,
  title,
  description,
  align = 'center',
  className = '',
}) => {
  return (
    <div className={`eco-section-header eco-section-header--${align} ${className}`.trim()}>
      {subtitle && <span className="eco-section-subtitle">{subtitle}</span>}
      {title && <h2 className="eco-section-title">{title}</h2>}
      {description && <p className="eco-section-description">{description}</p>}
    </div>
  );
};

export default SectionHeader;
