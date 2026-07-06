import React from 'react';

const PostIt = ({ post, onDelete }) => {
  const { title, description, important } = post;
  
  const backgroundColor = important ? '#EC7063' : '#FFFFCC';
  const textColor = important ? '#FFFFFF' : '#111';

  const rotation = Math.random() * 6 - 3;

  return (
    <div
      style={{
        backgroundColor: backgroundColor,
        padding: '20px 15px',
        borderRadius: '0',
        boxShadow: '4px 4px 10px rgba(0,0,0,0.5)',
        fontFamily: 'Arial, sans-serif',
        position: 'relative',
        minHeight: '120px',
        border: '1px solid rgba(0,0,0,0.1)',
        color: textColor,
        transform: `rotate(${rotation}deg)`,
        transition: 'transform 0.2s ease',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'rotate(0deg) scale(1.02)';
        e.currentTarget.style.boxShadow = '6px 6px 15px rgba(0,0,0,0.6)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = `rotate(${rotation}deg) scale(1)`;
        e.currentTarget.style.boxShadow = '4px 4px 10px rgba(0,0,0,0.5)';
      }}
    >
      {/* Botón X en la esquina superior derecha */}
      <button
        onClick={onDelete}
        style={{
          position: 'absolute',
          top: '4px',
          right: '8px',
          background: 'none',
          border: 'none',
          fontSize: '20px',
          fontWeight: 'bold',
          color: textColor,
          cursor: 'pointer',
          opacity: 0.6,
          padding: '0 5px',
          fontFamily: 'Arial, sans-serif'
        }}
        onMouseEnter={(e) => { e.target.style.opacity = '1'; }}
        onMouseLeave={(e) => { e.target.style.opacity = '0.6'; }}
      >
        x
      </button>

      <div style={{ width: '100%' }}>
        <h3 style={{
          fontSize: '22px',
          margin: '0 0 4px 0',
          fontWeight: 'bold',
          color: textColor,
          wordWrap: 'break-word'
        }}>
          {title}
        </h3>
        <p style={{
          fontSize: '16px',
          margin: '0',
          color: textColor,
          wordWrap: 'break-word',
          opacity: 0.9
        }}>
          {description}
        </p>
      </div>
    </div>
  );
};

export default PostIt;