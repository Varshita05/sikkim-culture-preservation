// PageReader.jsx
import React, { useRef, useState, useEffect } from "react";

const PageReader = ({ parentSelector, childSelector, voiceName }) => {
  const [index, setIndex] = useState(0);
  const utteranceRef = useRef(null);

  const getElements = () => {
    const parent = document.querySelector(parentSelector);
    if (!parent) return [];
    return Array.from(parent.querySelectorAll(childSelector));
  };

  const highlight = (el) => {
    getElements().forEach((e) => e.classList.remove("highlight"));
    if (el) el.classList.add("highlight");
  };

  const speakNext = () => {
    const elements = getElements();
    console
    if (index >= elements.length) {
      setIndex(0);
      return;
    }

    const text = elements[index].innerText.trim();
    if (!text) {
      setIndex((prev) => prev + 1);
      speakNext();
      return;
    }

    highlight(elements[index]);

    utteranceRef.current = new SpeechSynthesisUtterance(text);
    utteranceRef.current.lang = "en-US";
    utteranceRef.current.rate = 1;
    utteranceRef.current.pitch = 1;

    const voices = window.speechSynthesis.getVoices();
    const selectedVoice = voices.find((v) => v.name === voiceName);
    if (selectedVoice) utteranceRef.current.voice = selectedVoice;

    utteranceRef.current.onend = () => {
      setIndex((prev) => prev + 1);
      speakNext();
    };

    window.speechSynthesis.speak(utteranceRef.current);
  };

  const handlePlay = () => {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    } else if (!window.speechSynthesis.speaking) {
      speakNext();
    }
  };

  const handlePause = () => {
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
    }
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    setIndex(0);
    getElements().forEach((e) => e.classList.remove("highlight"));
  };

  // Load voices properly
  useEffect(() => {
    if (typeof speechSynthesis !== "undefined") {
      speechSynthesis.onvoiceschanged = () => {};
    }
  }, []);

  return (
    <div style={styles.panel}>
      <button onClick={handlePlay}>▶ Play</button>
      <button onClick={handlePause}>⏸ Pause</button>
      <button onClick={handleStop}>⏹ Stop</button>
    </div>
  );
};

const styles = {
  panel: {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    background: "rgba(0,0,0,0.7)",
    color: "white",
    padding: "10px 15px",
    borderRadius: "10px",
    display: "flex",
    gap: "10px",
    zIndex: 1000,
  },
};

export default PageReader;
