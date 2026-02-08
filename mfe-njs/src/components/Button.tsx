'use client';

import { useState } from 'react';

export default function Button() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <button
      onClick={handleClick}
      style={{
        padding: '12px 24px',
        fontSize: '16px',
        backgroundColor: '#10b981',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        fontWeight: '500',
        transition: 'background-color 0.2s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = '#059669';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = '#10b981';
      }}
    >
      Next.js Button (Clicked: {count})
    </button>
  );
}
