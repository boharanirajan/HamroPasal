import React from 'react';
import logo from '../assests/logo.jpg';

// Logo component that accepts width and height props (defaults to 150 x auto)
const Logo = ({ width = 150, height = 'auto' }) => {
  return (
    <div className="flex items-center">
      <img
        src={logo}
        alt="Logo"
        style={{
          width: `${width}px`,
          height: height === 'auto' ? 'auto' : `${height}px`,
          objectFit: 'contain',
        }}
        className="block"
      />
    </div>
  );
};

export default Logo;
