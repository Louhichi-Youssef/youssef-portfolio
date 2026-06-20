import React from 'react';
import { motion } from 'framer-motion';
import { CERTIFICATIONS } from '../constants';
import { HiCheckBadge } from 'react-icons/hi2';

const Certifications = () => {
  return (
    <section id="certifications" className="section-container bg-slate-50 dark:bg-slate-800/50">
      <div className="text-center mb-16">
        <h2 className="section-title">Certifications</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {CERTIFICATIONS.map((cert, index) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="card flex flex-col items-center text-center group"
          >
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/40 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <HiCheckBadge className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-outfit mb-2">
              {cert.title}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 font-medium mb-4">
              {cert.issuer}
            </p>
            <span className="mt-auto px-4 py-1 bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300 rounded-full text-sm font-semibold">
              {cert.year}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
