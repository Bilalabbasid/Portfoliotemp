import React from 'react';
import { Helmet } from 'react-helmet-async';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import ProjectDetails from './components/ProjectDetails';
import Achievements from './components/Achievements';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Shammas Javed - AI Engineer</title>
        <meta name="description" content="Shammas Javed - Senior AI Engineer specializing in autonomous agents, LLM integration, and enterprise AI automation solutions." />
      </Helmet>
      <Header />
      <main>
        <BrowserRouter>
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <About />
                  <Education />
                  <Experience />
                  <Projects />
                  <Achievements />
                  <Skills />
                  <Contact />
                </>
              }
            />
            <Route path="/projects/:slug" element={<ProjectDetails />} />
          </Routes>
        </BrowserRouter>
      </main>
    </div>
  );
}

export default App;