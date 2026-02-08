import React from "react";
import "./ProgressBar.scss";

function ProgressBar({ progress }) {
  const baseClass = "progress-bar";

  const colorClass = progress > 66 ? "success" : progress > 33 ? "warning" : "danger";

  return (
    <div className={baseClass}>
      <label>{progress}%</label>
      <div className={`${baseClass}__bar`}>
        <div className={`${baseClass}__fill ${baseClass}__${colorClass}`} style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}

export default ProgressBar;
