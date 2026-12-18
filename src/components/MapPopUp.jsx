import React, { useState, useEffect } from "react";
import "../styles/MapPopUp.css";

const MapPopup = () => {
  const [open, setOpen] = useState(false);   // popup state
  const [rolled, setRolled] = useState(false); // map rolled out
  const [showLevels, setShowLevels] = useState(false); // levels visible

  const handleOpen = () => {
    setOpen(true);
    setShowLevels(false); // reset levels
    setTimeout(() => setRolled(true), 100);
  };

  const handleClose = () => {
    setRolled(false);
    setShowLevels(false);
    setOpen(false);
  };

  // After map finishes rolling (2s), show levels
  useEffect(() => {
    if (rolled) {
      const timer = setTimeout(() => setShowLevels(true), 2000);
      return () => clearTimeout(timer);
    }
  }, [rolled]);

  return (
    <div>
      <button className="openBtn" onClick={handleOpen}>
        Open Map
      </button>

      {open && (
        <div className="overlay">
          <div className="popup">
            <button className="closeBtn" onClick={handleClose}>✖</button>
            <div className={`map-container ${rolled ? "open" : ""}`}>
              <div className={`title ${showLevels ? "show" : ""}`}><b>Top Monastories in Sikkim</b></div>
              <div className={`level level1 ${showLevels ? "show" : ""}`} data-label="Level 1"></div>
              <div className={`picture picture1 ${showLevels ? "show" : ""}`} data-label="Picture 1"></div>
              <div className={`level level2 ${showLevels ? "show" : ""}`} data-label="Level 2"></div>
              <div className={`picture picture2 ${showLevels ? "show" : ""}`} data-label="Picture 2"></div>
              <div className={`level level3 ${showLevels ? "show" : ""}`} data-label="Level 3"></div>
              <div className={`picture picture3 ${showLevels ? "show" : ""}`} data-label="Picture 3"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapPopup;
