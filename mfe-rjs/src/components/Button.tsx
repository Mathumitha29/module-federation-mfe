import React, { useState } from 'react';

const Button: React.FC = () => {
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
        backgroundColor: '#0070f3',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        fontWeight: '500',
        transition: 'background-color 0.2s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = '#0051cc';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = '#0070f3';
      }}
    >
      React Button (Clicked: {count})
    </button>
  );
};

export default Button;
