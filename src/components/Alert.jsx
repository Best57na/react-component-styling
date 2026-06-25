import React from 'react';

// Frown/Sad Face Icon for Error Alert
const ErrorIcon = ({ color }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ flexShrink: 0 }}
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M16 16c0-1.5-1.79-3-4-3s-4 1.5-4 3" />
    <line x1="9" y1="9" x2="9.01" y2="9" />
    <line x1="15" y1="9" x2="15.01" y2="9" />
  </svg>
);

// Warning Triangle Icon for Warning Alert
const WarningIcon = ({ color }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ flexShrink: 0 }}
  >
    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

// Info/Exclamation Circle Icon for Info Alert
const InfoIcon = ({ color }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ flexShrink: 0 }}
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

// Checkmark Circle Icon for Success Alert
const SuccessIcon = ({ color }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ flexShrink: 0 }}
  >
    <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

function Alert({ variant = 'info', children, style, ...props }) {
  // Pastel backgrounds and deep, readable text colors mapping exactly to the mockups
  const variants = {
    error: {
      backgroundColor: '#f8d7da',
      color: '#721c24',
      icon: <ErrorIcon color="#721c24" />,
    },
    warning: {
      backgroundColor: '#fde8d0',
      color: '#92400e',
      icon: <WarningIcon color="#92400e" />,
    },
    info: {
      backgroundColor: '#fef3c7',
      color: '#856404',
      icon: <InfoIcon color="#856404" />,
    },
    success: {
      backgroundColor: '#d1e7dd',
      color: '#0f5132',
      icon: <SuccessIcon color="#0f5132" />,
    },
  };

  const currentVariant = variants[variant] || variants.info;

  const baseStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '16px 20px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '700',
    fontFamily: 'inherit',
    lineHeight: '1.2',
    boxShadow: 'none',
    width: '100%',
    boxSizing: 'border-box',
    ...currentVariant,
  };

  // Merge the base variant styling with any custom inline style overrides
  const combinedStyle = {
    ...baseStyle,
    ...style,
    // Keep internal colors and bg from being accidentally overridden unless explicitly intended
    backgroundColor: style?.backgroundColor || baseStyle.backgroundColor,
    color: style?.color || baseStyle.color,
  };

  return (
    <div style={combinedStyle} {...props}>
      {currentVariant.icon}
      <span>{children}</span>
    </div>
  );
}

export default Alert;
