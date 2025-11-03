import React from "react";
import { Link } from "react-scroll";

const Footer = () => {
  return (
    <footer className="py-4 border-t border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4 text-center text-sm text-gray-600 dark:text-gray-400">
        <p>&copy; {new Date().getFullYear()} Rinky Rajkumar. All Rights Reserved.</p>
        <div className="mt-2">
          <Link to="home" smooth={true} duration={500} className="hover:text-light-primary dark:hover:text-dark-primary mx-2 cursor-pointer">Home</Link>
          <Link to="about" smooth={true} duration={500} className="hover:text-light-primary dark:hover:text-dark-primary mx-2 cursor-pointer">About</Link>
          <Link to="projects" smooth={true} duration={500} className="hover:text-light-primary dark:hover:text-dark-primary mx-2 cursor-pointer">Projects</Link>
          <Link to="contact" smooth={true} duration={500} className="hover:text-light-primary dark:hover:text-dark-primary mx-2 cursor-pointer">Contact</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;