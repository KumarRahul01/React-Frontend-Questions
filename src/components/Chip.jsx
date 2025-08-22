import React, { useEffect, useState } from 'react';

function ChipsInput() {
  // const [chipsData, setChipsData] = useState(() => {
  //   const data = localStorage.getItem('chipsData');
  //   return data ? JSON.parse(data) : [];
  // });
  const [chipsData, setChipsData] = useState([]);
  const [chipsText, setChipsText] = useState('');

  // Save chipsData to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('chipsData', JSON.stringify(chipsData));
  }, [chipsData]);

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && chipsText.trim() !== '') {
      const id = Date.now();
      setChipsData((prev) => [...prev, { chipsText: chipsText.trim(), id }]);
      setChipsText(''); // clear input
    }
  };

  const handleChipDelete = (id) => {
    const newChipsData = chipsData.filter((chip) => chip.id !== id);
    setChipsData(newChipsData);
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        margin: '40px 0',
      }}
    >
      <h2>Chips Input</h2>
      <input
        type="text"
        value={chipsText}
        onChange={(e) => setChipsText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type a chip and press tag"
        style={{ padding: '8px', width: '200px' }}
      />

      <div>
        {chipsData.length > 0 && (
          <div style={{ display: 'flex', gap: '32px' }}>
            {chipsData.map((chip) => (
              <div
                key={chip.id}
                style={{
                  backgroundColor: '#333',
                  borderRadius: '10px',
                  paddingInline: '12px',
                  paddingBlock: '6px',
                  marginBlock: '20px',
                }}
              >
                {chip.chipsText}{' '}
                <span
                  style={{
                    paddingLeft: '20px',
                    cursor: 'pointer',
                    color: 'red',
                  }}
                  role="button"
                  onClick={() => handleChipDelete(chip.id)}
                >
                  X
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ChipsInput;
