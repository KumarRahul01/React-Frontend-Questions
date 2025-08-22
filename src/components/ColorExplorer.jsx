import React, { useState } from 'react';
import { colorNameToHex } from '../utils/ColorData.js';

const ColorExplorer = () => {
  const [colorName, setColorName] = useState('');
  const [colorData, setColorData] = useState({
    name: '',
    code: '',
  });
  const [error, setError] = useState('');

  const handleColorSearch = () => {
    const myColor = colorName.trim();
    const res = colorNameToHex(myColor);
    if (res) {
      setColorData(() => ({ name: myColor, code: res }));
      console.log(res);
    } else {
      setError("Sorry! I couldn't recognize that color");
    }
  };

  return (
    <div className="container">
      <h1>Color Explorer</h1>
      <div className="input-section">
        <input
          type="text"
          value={colorName}
          onChange={(e) => setColorName(e.target.value)}
          data-testid="color-input"
          placeholder="Type a color name e.g. lavender"
        />
        <button data-testid="search-button" onClick={handleColorSearch}>
          🔍
        </button>
      </div>
      {!error ? (
        <div className="color-box" data-testid="color-box">
          <div
            style={{ backgroundColor: colorData.code }}
            className="preview"
            role="presentation"
            data-testid="color-preview"
          ></div>
          <p data-testid="color-name">
            <strong>Name:{colorData.name}</strong>
          </p>
          <p data-testid="color-hex">
            <strong>Hex:{colorData.code}</strong>
          </p>
        </div>
      ) : (
        <p>{error}</p>
      )}
    </div>
  );
};

export default ColorExplorer;
