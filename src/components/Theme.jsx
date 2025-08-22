import React, { useEffect, useState } from 'react';

function DarkModeToggle() {
  const [theme, setTheme] = useState('light-mode');
  const [isChecked, setIsChecked] = useState(false);

  const handleThemeChange = (e) => {
    setIsChecked(e.target.checked);
    if (!isChecked) {
      console.log('dark');
      setTheme('dark-mode');
    } else {
      console.log('light');
      setTheme('light-mode');
    }
  };

  return (
    <div className={`container ${theme}`}>
      <h1>Dark Mode Toggle</h1>
      <div className="toggle-container">
        <label className="switch">
          <input
            type="checkbox"
            checked={isChecked}
            onChange={handleThemeChange}
          />
          <span className="slider round"></span>
        </label>
        <span className="mode-text">
          {theme === 'light-mode' ? 'Light Mode' : 'Dark Mode'}
        </span>
      </div>
    </div>
  );
}

export default DarkModeToggle;
