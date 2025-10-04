import React from 'react';

const SkeletonBlock = ({ width = '100%', height = '20px' }) => {
  return (
    <div 
      style={{
        width,
        height,
        backgroundColor: '#e0e0e0',
        borderRadius: '4px',
        animation: 'pulse 1.5s ease-in-out infinite'
      }}
    />
  );
};

export default SkeletonBlock;