import React from "react";
import { useForm, ValidationError } from "@formspree/react";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

const Contact = () => {
  const [state, handleSubmit] = useForm("mkgpalrz"); // <-- IMPORTANT: Replace with your Formspree ID

  if (state.succeeded) {
    return <p className="text-center text-lg py-20">Thanks for your message! I'll get back to you soon.</p>;
  }

  return (
    <section id="contact" className="py-20 bg-light-card dark:bg-dark-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-3xl font-bold text-center mb-12">Contact Me</h2>
          <div className="max-w-lg mx-auto">
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <input type="text" id="name" name="name" placeholder="Your Name" className="w-full p-3 border rounded-md bg-transparent border-gray-400" required />
              </div>
              <div className="mb-4">
                <input type="email" id="email" name="email" placeholder="Your Email" className="w-full p-3 border rounded-md bg-transparent border-gray-400" required />
                <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-500 text-sm" />
              </div>
              <div className="mb-4">
                <textarea id="message" name="message" rows="4" placeholder="Your Message" className="w-full p-3 border rounded-md bg-transparent border-gray-400" required></textarea>
                <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-500 text-sm" />
              </div>
              <button type="submit" disabled={state.submitting} className="w-full bg-light-primary text-white p-3 rounded-md hover:opacity-90 transition-all">
                Send Message
              </button>
            </form>
            <div className="flex justify-center mt-8 space-x-6">
              <a href="https://www.linkedin.com/in/rinky-r-503aa4217/" target="_blank" rel="noopener noreferrer"><FaLinkedin className="text-3xl hover:text-light-primary dark:hover:text-dark-primary" /></a>
              <a href="https://github.com/RinkyRajkumar" target="_blank" rel="noopener noreferrer"><FaGithub className="text-3xl hover:text-light-primary dark:hover:text-dark-primary" /></a>
              <a href="mailto:rinkyrajkumarr@gmail.com"><FaEnvelope className="text-3xl hover:text-light-primary dark:hover:text-dark-primary" /></a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;