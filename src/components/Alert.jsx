import errorIcon from "../assets/icon-error.svg";
import warningIcon from "../assets/icon-warning.svg";
import infoIcon from "../assets/icon-info.svg";
import successIcon from "../assets/icon-success.svg";

function Alert({ variant = "info", message }) {
  const variantStyle = {
    error: {
      backgroundColor: "#FADADD",
      icon: errorIcon,
    },
    warning: {
      backgroundColor: "#FDEBD0",
      icon: warningIcon,
    },
    info: {
      backgroundColor: "#FEF9E7",
      icon: infoIcon,
    },
    success: {
      backgroundColor: "#D5F5E3",
      icon: successIcon,
    },
  };

  const { backgroundColor, icon } = variantStyle[variant];

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        backgroundColor: backgroundColor,
        borderRadius: "8px",
        padding: "14px 20px",
        marginBottom: "12px",
        color: "Black"
      }}
    >
      <img src={icon} alt={variant} style={{ width: "24px", height: "24px" }} />
      <span style={{ fontWeight: "bold", fontSize: "15px" }}>{message}</span>
    </div>
  );
}

export default Alert;
