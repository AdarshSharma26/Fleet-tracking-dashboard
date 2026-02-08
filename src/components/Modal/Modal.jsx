import React from "react";
import "./Modal.scss";

function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal__overlay" onClick={handleOverlayClick}>
      <div className="modal__content">
        <button className="modal__close-button" onClick={onClose}>
          ×
        </button>
        
        <div className="modal__body">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Modal;
