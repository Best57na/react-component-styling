// Base alert style
const baseStyle = {
  display: 'flex',
  alignItems: 'center',
  padding: '12px 16px',
  borderRadius: '4px',
  fontSize: '14px',
  fontWeight: '500',
  gap: '12px',
  margin: '8px 0',
  width: '650px',
  boxSizing: 'border-box',
};

// Alert type configurations
const alertConfig = {
  error: {
    backgroundColor: '#F9C8C8',
    color: '#444444',
    icon: '/frown.svg',
  },
  warning: {
    backgroundColor: '#F9D9C8',
    color: '#444444',
    icon: '/alert-triangle.svg',
  },
  info: {
    backgroundColor: '#F9EBC8',
    color: '#444444',
    icon: '/alert-circle.svg',
  },    
  success: {
    backgroundColor: '#CEF7CD',
    color: '#444444',
    icon: '/check-circle.svg',
  },
};

function Alert({ type = 'info', text = 'Alert message' }) {
  const config = alertConfig[type] || alertConfig.info;

  const alertStyle = {
    ...baseStyle,
    backgroundColor: config.backgroundColor,
    color: config.color,
  };

  const iconStyle = {
    width: '20px',
    height: '20px',
    flexShrink: 0,
  };

  return (
    <div style={alertStyle}>
      <img src={config.icon} alt={type} style={iconStyle} />
      <span>{text}</span>
    </div>
  );
}

export default Alert;
