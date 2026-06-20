import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Languages from './components/Languages';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-sans transition-colors duration-300">
      <Helmet>
        <title>Youssef Louhichi | Portfolio</title>
        <meta name="description" content="Portfolio of Youssef Louhichi, Business Intelligence Graduate & Full-Stack Developer." />
        <meta name="keywords" content="Youssef Louhichi, Portfolio, Full-Stack Developer, AI Developer, Data Analyst, Business Intelligence" />
      </Helmet>

      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Languages />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
