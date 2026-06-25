import React, { useState } from 'react';

function Button({ variant = 'primary', children, style, ...props }) {
  const [isHovered, setIsHovered] = useState(false);

  // Base styles for the button to make it look clean and professional
  const baseStyle = {
    padding: '10px 24px',
    fontSize: '12px',
    fontWeight: '500',
    borderRadius: '4px',
    border: 'none',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background-color 0.15s ease-in-out, transform 0.1s ease',
    fontFamily: 'inherit',
    minWidth: '120px',
    outline: 'none',
    boxShadow: isHovered ? '0 4px 6px rgba(0, 0, 0, 0.1)' : 'none',
    transform: isHovered ? 'translateY(-1px)' : 'none',
  };

  // Modern, vibrant color palettes for each variant matching the mockups
  const variantStyles = {
    primary: {
      backgroundColor: isHovered ? '#0b5ed7' : '#0d6efd',
      color: '#ffffff',
    },
    secondary: {
      backgroundColor: isHovered ? '#00b7eb' : '#00a3e0',
      color: '#ffffff',
    },
    error: {
      backgroundColor: isHovered ? '#bd2130' : '#dc3545',
      color: '#ffffff',
    },
    success: {
      backgroundColor: isHovered ? '#1e7e34' : '#28a745',
      color: '#ffffff',
    }
  };

  // Merge base styles, variant styles, and custom overrides passed from props
  const combinedStyle = {
    ...baseStyle,
    ...(variantStyles[variant] || variantStyles.primary),
    ...style
  };

  return (
    <button
      style={combinedStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
