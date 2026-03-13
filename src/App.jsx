import { useState } from "react";
import "./App.css";

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);

  return `rgb(${r}, ${g}, ${b})`;
}

function isValidHex(hex) {
  return /^#[0-9A-Fa-f]{6}$/.test(hex);
}

function App() {
  const [hex, setHex] = useState("");
  const [result, setResult] = useState("");
  const [isError, setIsError] = useState(false);

  function handleChange(e) {
    const value = e.target.value;

    setHex(value);

    if (value.length !== 7) {
      setResult("");
      setIsError(false);
      return;
    }

    if (isValidHex(value)) {
      const rgb = hexToRgb(value);

      setResult(rgb);
      setIsError(false);

      document.body.style.backgroundColor = value;
    } else {
      setResult("Ошибка!");
      setIsError(true);

      document.body.style.backgroundColor = "#8b3a3a";
    }
  }

  return (
    <div className="container">
      <input
        className="input-field"
        value={hex}
        onChange={handleChange}
        maxLength="7"
        placeholder="#000000"
      />

      {result && (
        <span className={`result ${isError ? "error" : ""}`}>{result}</span>
      )}
    </div>
  );
}

export default App;
