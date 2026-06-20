import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="section-container bg-slate-50 dark:bg-slate-800/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">About Me</h2>
        
        <div className="max-w-4xl mx-auto text-center md:text-left space-y-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
          <p>
            I am a recent <strong>Business Intelligence graduate</strong> with a profound passion for <strong>Full-Stack Development, Artificial Intelligence, and Data Analytics</strong>. My academic journey and hands-on projects have equipped me with a robust foundation in building intelligent systems that extract actionable insights from complex data.
          </p>
          <p>
            I thrive at the intersection of data and development, leveraging modern frameworks like React and Node.js alongside AI tools like TensorFlow and Gemini AI. My goal is to create scalable, user-centric applications that solve real-world problems.
          </p>
          <p>
            I am actively seeking dynamic opportunities in <strong>Europe</strong> (France, Germany, Belgium, Luxembourg, Switzerland, Austria, Spain) and <strong>Canada</strong>. I am eager to collaborate with forward-thinking teams, contribute to innovative projects, and continue expanding my technical horizons in a global environment.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
