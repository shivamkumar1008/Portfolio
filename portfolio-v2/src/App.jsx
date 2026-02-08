import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Concepts from './components/Concepts';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';

import Background from './components/Background';

function App() {
  return (
    <div className="min-h-screen font-inter relative">
      <Background />
      <Header />
      <main className="relative z-10">
        <Hero />
        <Concepts />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

    </div>
  );
}

export default App;
