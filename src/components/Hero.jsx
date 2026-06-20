import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiDownload } from 'react-icons/hi';
import { PERSONAL_INFO } from '../constants';

const Hero = () => {
  return (
    <section id="hero" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 left-1/2 w-full -translate-x-1/2 h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-100 dark:bg-green-900/20 rounded-full blur-3xl opacity-50 transform translate-x-1/3 -translate-y-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-50 dark:bg-blue-900/10 rounded-full blur-3xl opacity-50 transform -translate-x-1/3 translate-y-1/4"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            <h2 className="text-green-500 font-semibold tracking-wide uppercase text-sm mb-4">
              Hello, I'm
            </h2>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-outfit text-slate-900 dark:text-white mb-6 leading-tight">
              {PERSONAL_INFO.name}
            </h1>
            <h3 className="text-2xl md:text-3xl font-medium text-slate-700 dark:text-slate-300 mb-6">
              {PERSONAL_INFO.title.split(' | ')[1]}
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Business Intelligence graduate passionate about Full-Stack Development, Artificial Intelligence, and Data Analytics. I build intelligent web and mobile applications using modern technologies and AI solutions.
            </p>
            
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a href="#contact" className="btn-primary group">
                Contact Me
              </a>
              <a href="/CV_Youssef_Louhichi_eng.pdf" download="CV_Youssef_Louhichi_eng.pdf" className="btn-outline group inline-flex items-center gap-2">
                Download CV
                <HiDownload className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>

            <div className="mt-10 flex items-center justify-center lg:justify-start gap-6">
              <a 
                href={PERSONAL_INFO.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <FaGithub className="w-7 h-7" />
              </a>
              <a 
                href={PERSONAL_INFO.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="w-7 h-7" />
              </a>
            </div>
          </motion.div>

          {/* Profile Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 w-full max-w-md lg:max-w-none flex justify-center lg:justify-end"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <div className="absolute inset-0 bg-gradient-to-tr from-green-400 to-green-300 rounded-full blur-2xl opacity-40 animate-pulse"></div>
              <div className="absolute inset-4 bg-slate-200 dark:bg-slate-800 rounded-full border-4 border-white dark:border-slate-700 shadow-2xl overflow-hidden flex items-center justify-center">
                <img 
                  src="/profile.png" 
                  alt="Youssef Louhichi" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'block';
                  }}
                />
                <span className="text-slate-400 dark:text-slate-500 text-lg font-medium hidden">Profile Image</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
