import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCE } from '../constants';
import { HiBriefcase } from 'react-icons/hi';

const Experience = () => {
  return (
    <section id="experience" className="section-container bg-slate-50 dark:bg-slate-800/50">
      <div className="text-center mb-16">
        <h2 className="section-title">Professional Experience</h2>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="relative border-l-2 border-green-200 dark:border-green-900/50 ml-3 md:ml-6 pl-8 md:pl-12 space-y-12">
          {EXPERIENCE.map((exp, index) => (
            <motion.div 
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[41px] md:-left-[57px] top-1 w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/50 border-4 border-white dark:border-slate-800 flex items-center justify-center text-green-600 dark:text-green-400">
                <HiBriefcase className="w-5 h-5" />
              </div>

              <div className="card">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white font-outfit">
                      {exp.title}
                    </h3>
                    <p className="text-lg text-green-600 dark:text-green-400 font-medium">
                      {exp.company}
                    </p>
                  </div>
                  <span className="inline-block mt-2 md:mt-0 px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-sm font-medium rounded-full">
                    {exp.period}
                  </span>
                </div>
                
                <ul className="space-y-3 mt-6">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start text-slate-600 dark:text-slate-400">
                      <span className="mr-3 text-green-500 mt-1.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
