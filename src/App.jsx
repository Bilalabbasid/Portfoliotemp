import React from 'react';
import { Helmet } from 'react-helmet-async';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Education from './components/Education.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import Contact from './components/Contact.jsx';
import ProjectDetails from './components/ProjectDetails.jsx';
import Achievements from './components/Achievements.jsx';
import AchievementDetails from './components/AchievementDetails.jsx';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Shammas Javed - AI Engineer</title>
        <meta name="description" content="Shammas Javed - Senior AI Engineer specializing in autonomous agents, LLM integration, and enterprise AI automation solutions." />
      </Helmet>
      <BrowserRouter>
        <Header />
        <main>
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
                  <Skills />
                  <Achievements />
                  <Contact />
                </>
              }
            />
            <Route path="/projects/:slug" element={<ProjectDetails />} />
            <Route path="/achievements/:slug" element={<AchievementDetails />} />
          </Routes>
        </main>
      </BrowserRouter>
    </div>
  );
}

export default App;
