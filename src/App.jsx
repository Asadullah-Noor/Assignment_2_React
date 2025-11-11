import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './section/Hero';
import Gallery from './section/Gallery';
import Contact from './section/Contact';

const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  // Toggle dark mode globally on <html> tag
  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-black'}`}>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <Hero />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
