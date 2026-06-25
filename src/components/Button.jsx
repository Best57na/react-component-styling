// Base style applied to all buttons
const baseStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '171.19px',
    height: '50px',
    border: 'none',
    borderRadius: '4px',
    padding: '0 16px',
    margin: '8px 0',
    color: '#FFFFFF',
    fontSize: '16px',
};

// Color variations for different button styles
const colorMap = {
  primary: '#0052FF',
  secondary: '#00B4D8',
};

function Button({ variant = 'primary', text = 'Large', onClick, color }) {
  const backgroundColor = color || colorMap[variant] || colorMap.primary;
  const buttonStyle = {
    ...baseStyle,
    backgroundColor,
  };

  return (
    <button style={buttonStyle} onClick={onClick}>
      {text}
    </button>
  );
}

export default Button;

