function Button({ variant = "primary", label = "Large" }) {
  const baseStyle = {
    padding: "10px 40px",
    fontSize: "16px",
    fontWeight: "bold",
    color: "#ffffff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  };

  const variantStyle = {
    primary: {
      backgroundColor: "#1d6ae5",
    },
    secondary: {
      backgroundColor: "#17c0e8",
    },
  };

  return (
    <button style={{ ...baseStyle, ...variantStyle[variant] }}>
      {label}
    </button>
  );
}

export default Button;
