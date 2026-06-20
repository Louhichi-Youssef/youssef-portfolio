import React from 'react';
import { motion } from 'framer-motion';
import { LANGUAGES } from '../constants';

const Languages = () => {
  return (
    <section id="languages" className="section-container">
      <div className="text-center mb-16">
        <h2 className="section-title">Languages</h2>
      </div>

      <div className="max-w-3xl mx-auto space-y-8">
        {LANGUAGES.map((lang, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="flex justify-between items-end mb-2">
              <span className="text-lg font-semibold text-slate-800 dark:text-white font-outfit">
                {lang.name}
              </span>
              <span className="text-sm font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-3 py-1 rounded-full">
                {lang.level}
              </span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
              <motion.div
                className="bg-green-500 h-3 rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: `${lang.percentage}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 + (index * 0.1) }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Languages;
