import { useState } from 'react';

function checkStrength(pwd) {
  const checks = [
    pwd.length >= 8,
    /[A-Z]/.test(pwd),
    /[a-z]/.test(pwd),
    /[0-9]/.test(pwd),
    /[^A-Za-z0-9]/.test(pwd),
  ];

  const passed = checks.filter(Boolean).length;
  if (passed === 1) return 'Level 1';
  if (passed >= 2 && passed <= 3) return 'Level 2';
  if (passed >= 4 && passed <= 5) return 'Level 3';
  return 'Weak Password';
}

const PasswordStength = () => {
  const [password, setPassword] = useState('');
  const [strength, setstrength] = useState('');

  const handleCheckStrength = () => {
    setstrength(checkStrength(password));
  };

  return (
    <>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItem: 'center',
          justifyContent: 'center',
        }}
      >
        <h2>Password Strength Checker</h2>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleCheckStrength}>Check Strength</button>
        {strength && <div>Strength:{strength}</div>}
      </div>
    </>
  );
};

export default PasswordStength;
