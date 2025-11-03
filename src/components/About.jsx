import React from "react";
import { motion } from "framer-motion";
import profileImage from "../assets/profile.jpg";

const skills = ["HTML", "CSS", "JavaScript", "React", "Python", "Java", "MongoDB", "Git", "Tailwind CSS"];

const About = () => {
  return (
    <section id="about" className="py-20 bg-light-card dark:bg-dark-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-3xl font-bold text-center mb-12">About Me</h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-12">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="md:w-1/3"
            >
              <img
                src={profileImage}
                alt="Rinky Rajkumar"
                className="rounded-full w-60 h-60 mx-auto object-cover shadow-lg"
              />
            </motion.div>
            <div className="md:w-2/3 text-center md:text-left">
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
                I am a passionate and driven developer ready for a professional role. My primary focus is on building user-friendly and efficient web applications. Alongside my technical pursuits, I hold a strong aspiration for a career in the civil services, driven by a desire to contribute to society.
              </p>
              <h3 className="text-2xl font-semibold mb-4">Core Skills</h3>
              <div className="flex flex-wrap justify-center md:justify-start gap-2">
                {skills.map((skill) => (
                  <span key={skill} className="bg-indigo-100 text-indigo-800 text-sm font-medium px-3 py-1 rounded-full dark:bg-indigo-900 dark:text-indigo-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;