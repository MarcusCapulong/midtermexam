import React, { useState } from "react";
import "./App.css";

/* Small presentational input that shows the current message */
function Readout({ text }) {
  return (
    <input
      className="display"
      type="text"
      value={text}
      readOnly
      aria-label="readout"
    />
  );
}

/* Reusable button component that reports its label when clicked */
function CalcButton({ label, onActivate }) {
  return (
    <button
      type="button"
      onClick={() => onActivate(label)}
      aria-label={`button ${label}`}
    >
      {label}
    </button>
  );
}

/* App (main) — manages the shown text and button interactions */
export default function App() {
  const [text, setText] = useState("10 Things That Require Zero Talent");

  const handleSelection = (key) => {
    const messages = {
      "1": "1 - Being On Time",
      "2": "2 - Making An Effort",
      "3": "3 - Being High Energy",
      "4": "4 - Having A Positive Attitude",
      "5": "5 - Being Passionate",
      "6": "6 - Using Good Body Language",
      "7": "7 - Being Coachable",
      "8": "8 - Doing A Little Extra",
      "9": "9 - Being Prepared",
      "0": "0 - Having A Strong Work Ethic",
      NAME: "MARCUS NOEL L. CAPULONG",
      SUBJ: "C-PCIT9",
    };

    setText(messages[key] ?? "10 Things That Require Zero Talent");
  };

  return (
    <div className="container">
      <div className="calculator">
        <h1 className="header">MARCUS NOEL L. CAPULONG - IT3B</h1>
        <Readout text={text} />

        <div className="buttons">
          <CalcButton label="7" onActivate={handleSelection} />
          <CalcButton label="8" onActivate={handleSelection} />
          <CalcButton label="9" onActivate={handleSelection} />

          <CalcButton label="4" onActivate={handleSelection} />
          <CalcButton label="5" onActivate={handleSelection} />
          <CalcButton label="6" onActivate={handleSelection} />

          <CalcButton label="1" onActivate={handleSelection} />
          <CalcButton label="2" onActivate={handleSelection} />
          <CalcButton label="3" onActivate={handleSelection} />

          <CalcButton label="NAME" onActivate={handleSelection} />
          <CalcButton label="0" onActivate={handleSelection} />
          <CalcButton label="SUBJ" onActivate={handleSelection} />
        </div>
      </div>
    </div>
  );
}