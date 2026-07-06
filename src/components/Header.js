import React from 'react';

const Header = () => {
  return (
    <div style={{ marginBottom: '5px' }}>
      <h1 style={{
        fontFamily: "'Reenie Beanie', cursive",
        color: '#111',
        fontSize: '3.5rem',
        fontWeight: 'bold',
        textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
        margin: '0',
        padding: '5px 0'
      }}>
        Post It Simulator!
      </h1>
    </div>
  );
};

export default Header;