import React, { useEffect } from "react";
import { createPortal } from "react-dom";

const PortalModal = ({ isOpen, onClose, title, children }) => {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div className="hextech-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="hextech-modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="hextech-modal-header">
          <h3>{title}</h3>
          <button type="button" className="hextech-btn" onClick={onClose}>
            Close [ESC]
          </button>
        </div>
        <div className="hextech-modal-body">{children}</div>
      </div>
    </div>,
    document.body
  );
};

export default PortalModal;