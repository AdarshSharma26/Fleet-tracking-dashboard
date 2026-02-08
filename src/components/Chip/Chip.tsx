import React from "react";
import "./Chip.scss";

function Chip({ label, color = "default" }) {
  const baseClass = "chip";
  const colorClass = `${baseClass}--${label.toLowerCase().replace(/[\s_]/g, "")}`;

  return (
    <div className={`${baseClass} ${colorClass}`}>
      <div className={`${baseClass}__label `}>{label}</div>
    </div>
  );
}

export default Chip;