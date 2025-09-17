import React from 'react';

const FloatingParticles = () => {
  return (
    <div className="floating-particles">
      {[...Array(9)].map((_, index) => (
        <div key={index} className="particle"></div>
      ))}
    </div>
  );
};

export default FloatingParticles;

