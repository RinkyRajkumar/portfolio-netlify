import React from "react";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center text-center relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse dark:bg-indigo-800"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000 dark:bg-blue-800"></div>
        <div className="absolute bottom-0 -left-4 w-72 h-72 bg-gray-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000 dark:bg-gray-800"></div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 px-4"
      >
        <h1 className="text-5xl md:text-7xl font-bold">RINKY RAJKUMAR</h1>
        <p className="mt-4 text-xl md:text-2xl text-gray-600 dark:text-gray-300">
          Computer Science Student & Code Enthusiast
        </p>
        <p className="mt-2 text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          I love coding and constantly seek to learn new things that challenge and expand my skills.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <a
            href="/resume.pdf"
            download
            className="px-6 py-3 font-semibold text-white bg-light-primary dark:bg-dark-primary rounded-full hover:opacity-90 transition-transform transform hover:scale-105"
          >
            Download Resume
          </a>
          <a
            href="#contact"
            className="px-6 py-3 font-semibold bg-gray-200 dark:bg-gray-700 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 transition-transform transform hover:scale-105"
          >
            Contact Me
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Home;