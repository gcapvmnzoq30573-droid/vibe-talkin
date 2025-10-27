import React from 'react';

const Header = ({ title }) => {
  return (
    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8 text-center text-blue-500">
      {title}
    </h1>
  );
};

export default Header;
