import React, { useState } from 'react';
import './styles.css';

export default function PinItems() {
  const [items, setItems] = useState([
    { id: 1, text: 'Buy groceries', pinned: false },
    { id: 2, text: 'Call Alice', pinned: false },
    { id: 3, text: 'Meeting with Bob', pinned: false },
    { id: 4, text: 'Pay electricity bill', pinned: false },
    { id: 5, text: 'Read a book', pinned: false },
    { id: 6, text: 'Go for a walk', pinned: false },
    { id: 7, text: 'Fix bug #234', pinned: false },
    { id: 8, text: 'Review pull requests', pinned: false },
  ]);

  const handleChange = (id) => {
    if (items[id].pinned === false) {
      console.log('id', id);
      const newList = items.filter((item) => item.id !== id);
      const myObj = items.filter((item) => item.id === id);
      myObj[0].pinned = true;
      newList.unshift(myObj[0]);
      console.log('newList', newList);
      setItems(newList);
    } else {
      items[id].pinned = false;
      console.log('items after list', items);
    }
  };

  return (
    <div className="container" data-testid="app-container">
      <h3 data-testid="main-title">Pin Items To Top</h3>
      <ul data-testid="item-list">
        {items.map((item) => (
          <li key={item.id} className={item.pinned ? 'pinned' : ''}>
            <label>
              <input
                type="checkbox"
                onChange={() => handleChange(item.id)}
                data-testid={`pin-checkbox-${item.id}`}
              />
              {item.text}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
