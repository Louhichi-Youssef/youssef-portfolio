import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '../constants';

const SkillCategory = ({ title, skills, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="card"
  >
    <h3 className="text-xl font-semibold mb-6 text-slate-800 dark:text-white font-outfit border-b border-slate-100 dark:border-slate-700 pb-3">
      {title}
    </h3>
    <div className="flex flex-wrap gap-3">
      {skills.map((skill, index) => (
        <span 
          key={index} 
          className="px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium hover:bg-green-100 hover:text-green-700 dark:hover:bg-green-900/30 dark:hover:text-green-400 transition-colors cursor-default"
        >
          {skill}
        </span>
      ))}
    </div>
  </motion.div>
);

const Skills = () => {
  return (
    <section id="skills" className="section-container">
      <div className="text-center mb-16">
        <h2 className="section-title">Technical Skills</h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mt-4">
          A comprehensive overview of my technical expertise, ranging from full-stack development to AI and Data Science.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <SkillCategory title="Frontend Development" skills={SKILLS.frontend} delay={0.1} />
        <SkillCategory title="Backend & APIs" skills={SKILLS.backend} delay={0.2} />
        <SkillCategory title="Databases" skills={SKILLS.databases} delay={0.3} />
        <SkillCategory title="AI & Data Science" skills={SKILLS.ai} delay={0.4} />
        <SkillCategory title="Business Intelligence" skills={SKILLS.bi} delay={0.5} />
        <SkillCategory title="Tools & Content Creation" skills={[...SKILLS.tools, ...SKILLS.content]} delay={0.6} />
      </div>
    </section>
  );
};

export default Skills;
