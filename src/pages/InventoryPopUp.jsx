import React from "react";

function CustomPopup({
  title,
  subtitle,
  icon,
  actions,
  onClose,
  style = {},
  buttonsStyle = {},
}) {
  return (
    <div className="popup-overlay" onClick={onClose}>
      <div
        className="popup-modal"
        style={{
          minWidth: 340,
          maxWidth: 420,
          background: "#fff",
          borderRadius: 16,
          boxShadow: "0 2px 16px #d3d6dd44",
          padding: 28,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          ...style,
        }}
        onClick={e => e.stopPropagation()}
      >
        <button
          className="popup-modal-close"
          style={{
            border: "none",
            background: "transparent",
            fontSize: 24,
            cursor: "pointer",
            position: "absolute",
            top: 18,
            right: 18,
            color: "#bbb"
          }}
          onClick={onClose}
        >
          ×
        </button>
        {icon && (
          <div style={{ fontSize: 44, marginBottom: 10 }}>{icon}</div>
        )}
        <div style={{ fontWeight: 800, fontSize: 23, marginBottom: 4, color: "#222" }}>
          {title}
        </div>
        {subtitle && (
          <div style={{ marginBottom: 18, color: "#899", textAlign: "center" }}>
            {subtitle}
          </div>
        )}
        <div
          className="popup-modal-buttons"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
            width: "100%",
            ...buttonsStyle,
          }}
        >
          {actions}
        </div>
      </div>
    </div>
  );
}

export default CustomPopup;
