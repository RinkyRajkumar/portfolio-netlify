import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { FaSun, FaMoon, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleThemeSwitch = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const navLinks = ["Home", "About", "Projects", "Contact"];

  return (
    <nav className="sticky top-0 z-50 bg-light-background/80 dark:bg-dark-background/80 backdrop-blur-md shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="home" smooth={true} duration={500} className="text-2xl font-bold text-light-primary dark:text-dark-primary cursor-pointer">
            Rinky Rajkumar
          </Link>
          <div className="hidden md:flex items-center space-x-4">
            {navLinks.map((link) => (
              <Link
                key={link}
                to={link.toLowerCase()}
                smooth={true}
                duration={500}
                className="px-3 py-2 text-sm font-medium text-light-text dark:text-dark-text hover:text-light-primary dark:hover:text-dark-primary transition-colors cursor-pointer"
              >
                {link}
              </Link>
            ))}
            <button onClick={handleThemeSwitch} className="p-2 rounded-full">
              {theme === "dark" ? <FaSun /> : <FaMoon />}
            </button>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={handleThemeSwitch} className="p-2 rounded-full mr-2">
              {theme === "dark" ? <FaSun /> : <FaMoon />}
            </button>
            <button onClick={() => setNav(!nav)}>{nav ? <FaTimes /> : <FaBars />}</button>
          </div>
        </div>
      </div>
      {nav && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link}
                to={link.toLowerCase()}
                smooth={true}
                duration={500}
                onClick={() => setNav(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-light-text dark:text-dark-text hover:text-light-primary dark:hover:text-dark-primary transition-colors cursor-pointer"
              >
                {link}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;