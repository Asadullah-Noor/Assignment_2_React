import React from "react";

const Footer = () => {
  return (
    <footer className="p-4 text-center text-black bg-gray-200 dark:bg-gray-900 dark:text-black transition-colors duration-300">
      © {new Date().getFullYear()} Product Gallery | All Rights Reserved
    </footer>
  );
};

export default Footer;
