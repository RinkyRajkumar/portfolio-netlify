import React from "react";
import { motion } from "framer-motion";

const projectData = [
  {
    name: "Teacher Dashboard For Student Assessment",
    stack: "React, Node.js, MongoDB, HTML, CSS",
    description: "A web app dashboard which can be use on phone and computer to assess students.",
    code: "https://github.com/RinkyRajkumar",
    demo: "https://github.com/RinkyRajkuamar",
  },
  {
    name: "Sneaker Store E-commerce Website",
    stack: "React, Java, html, CSS",
    description: "A fully functional e-commerce website for buying sneakers a good prices.",
    code: "https://github.com/RinkyRajkumar",
    demo: "https://github.com/RinkyRajkuamar",
  },
  {
    name: "Weather Prediction System Using Machine Learning",
    stack: "React, Python, Machine Learning, HTML, CSS",
    description: "A weather prediction dashboard that predicts weather using Machine Learning algorithms.",
    code: "https://github.com/RinkyRajkuamar",
    demo: "https://github.com/RinkyRajkuamar",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-3xl font-bold text-center mb-12">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projectData.map((project, index) => (
              <motion.div
                key={index}
                className="bg-light-card dark:bg-dark-card rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{project.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{project.stack}</p>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
                  <div className="flex justify-between">
                    <a href={project.code} target="_blank" rel="noopener noreferrer" className="text-light-primary dark:text-dark-primary hover:underline">View Code</a>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-light-primary dark:text-dark-primary hover:underline">Live Demo</a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;