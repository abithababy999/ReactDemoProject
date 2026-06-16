import React, { useState } from 'react';
import { FiSun, FiMoon } from 'react-icons/fi';

const Navbar: React.FC = () => {
  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    setDark(prev => !prev);
    document.body.classList.toggle('dark');
  };

  return (
    <nav className="navbar">
      <span className="navbar__brand">AI Interview Coach</span>
      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label="Toggle dark mode"
      >
        {dark ? <FiSun size={18} /> : <FiMoon size={18} />}
      </button>
    </nav>
  );
};

export default Navbar;