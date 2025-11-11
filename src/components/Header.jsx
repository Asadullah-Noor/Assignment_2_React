import React from 'react';
import { CiLight } from "react-icons/ci";
import { MdDarkMode } from "react-icons/md";

const Header = ({ darkMode, setDarkMode }) => {
  const handleToggle = () => setDarkMode(!darkMode);

  return (
    <header className={`p-4 flex justify-between items-center shadow-md ${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}>
      <h1 className="text-2xl font-bold font-serif">BuyMe</h1>
      <button 
        onClick={handleToggle} 
        className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
        aria-label="Toggle Theme"
      >
        {darkMode ? <MdDarkMode size={24} /> : <CiLight size={24} />}
      </button>
    </header>
  );
};

export default Header;
