import React from 'react';
import { Mail, Github, Linkedin, ChevronDown, Brain, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { useDemoAnim } from '../contexts/AnimationDemoContext.jsx';
import { FloatingBadge } from './SpringAnimations.jsx';
import clsx from 'clsx';
import TiltedCard from './TiltedCard.jsx';

const Hero = () => {
  const { demoEnabled } = useDemoAnim();
  
  const scrollToAbout = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black flex items-center justify-center overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {/* Neural network pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1000 1000">
            <defs>
              <pattern id="neural-grid" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <circle cx="50" cy="50" r="2" fill="currentColor" className="text-cyan-400">
                  <animate attributeName="opacity" values="0.3;1;0.3" dur="3s" repeatCount="indefinite" />
                </circle>
                <line x1="50" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.5" className="text-cyan-400" opacity="0.3" />
                <line x1="50" y1="50" x2="50" y2="100" stroke="currentColor" strokeWidth="0.5" className="text-cyan-400" opacity="0.3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#neural-grid)" />
          </svg>
        </div>

        {/* Floating AI elements (animated with framer-motion) */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-72 h-72 bg-[color:var(--ai-cyan)]/20 rounded-full blur-3xl"
          animate={{ y: (demoEnabled ? [-40, 32, -40] : [-22, 18, -22]), opacity: [0.4, 1, 0.4], rotate: (demoEnabled ? [0, 12, 0] : [0, 6, 0]), scale: (demoEnabled ? [1, 1.12, 1] : [1, 1.06, 1]) }}
          transition={{ duration: (demoEnabled ? 6 : 9), repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
        />

        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[color:var(--ai-purple)]/18 rounded-full blur-3xl"
          animate={{ x: (demoEnabled ? [0, -48, 0] : [0, -28, 0]), y: (demoEnabled ? [0, 28, 0] : [0, 18, 0]), opacity: [0.35, 1, 0.35], rotate: (demoEnabled ? [0, -8, 0] : [0, -4, 0]), scale: (demoEnabled ? [1, 1.08, 1] : [1, 1.04, 1]) }}
          transition={{ duration: (demoEnabled ? 8 : 12), repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: 0.5 }}
        />

        <motion.div
          className="absolute top-1/2 right-1/3 w-48 h-48 bg-[color:var(--ai-blue)]/12 rounded-full blur-2xl"
          animate={{ y: (demoEnabled ? [-14, 16, -14] : [-6, 8, -6]), x: [0, 6, 0], opacity: [0.4, 0.85, 0.4] }}
          transition={{ duration: (demoEnabled ? 6 : 8), repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: 0.4 }}
        />

        {/* small drifting accents */}
        <motion.div
          className="absolute left-10 top-3 w-24 h-24 bg-[color:var(--ai-cyan)]/8 rounded-full blur-2xl"
          animate={{ y: [0, -10, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 12, repeat: Infinity, repeatType: 'mirror', ease: 'linear' }}
        />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* read demo flag */}
            {/**/}
        <motion.div
          initial={{ opacity: 0, y: (demoEnabled ? 52 : 36), scale: (demoEnabled ? 0.985 : 0.995) }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: (demoEnabled ? 0.9 : 0.8), ease: 'easeOut' }}
          className="flex flex-col lg:flex-row items-center justify-between gap-12"
        >
          {/* Text Content */}
          <div className={clsx('flex-1 text-center lg:text-left space-y-8')}>
            {/* AI Badge */}
            <div className="flex items-center justify-center lg:justify-start mb-6">
              <FloatingBadge demoEnabled={demoEnabled}>
                <div className="flex items-center gap-2 px-4 py-2 bg-[color:var(--ai-cyan)]/18 border border-[color:var(--ai-cyan)]/30 rounded-full backdrop-blur-sm">
                  <Brain size={16} className="text-[color:var(--ai-cyan)]" />
                  <span className="text-[color:var(--ai-cyan)]/95 text-sm font-medium">AI Engineer</span>
                  <Zap size={16} className="text-[color:var(--ai-cyan)] animate-pulse" />
                </div>
              </FloatingBadge>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
                Shammas
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
                  Javed
                </span>
              </h1>
              <h2 className="text-xl sm:text-2xl lg:text-3xl text-cyan-200 font-light">
                Artificial Intelligence Engineer
              </h2>
              <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Building AI-powered automation, intelligent agents, and scalable solutions.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-6">
              <a
                href="mailto:shammas.sj@gmail.com"
                className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[color:var(--ai-cyan)] to-[color:var(--ai-blue)] hover:from-[color:var(--ai-cyan)]/90 hover:to-[color:var(--ai-blue)]/90 text-white rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
              >
                <Mail size={20} />
                <span className="hidden sm:inline">Email</span>
              </a>
              <a
                href="https://github.com/Shammasjaved"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/10 hover:bg-cyan-500/20 text-white rounded-lg transition-all duration-300 transform hover:scale-110 hover:shadow-lg backdrop-blur-sm border border-white/20 hover:border-cyan-400/50"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/shammas-javed/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/10 hover:bg-cyan-500/20 text-white rounded-lg transition-all duration-300 transform hover:scale-110 hover:shadow-lg backdrop-blur-sm border border-white/20 hover:border-cyan-400/50"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Profile Image + Tilted Card */}
          <div className="flex-shrink-0 flex items-center gap-6">
            <motion.div whileHover={{ scale: 1.02 }} className="relative group">
              {/* AI-themed glow effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-[color:var(--ai-cyan)] via-[color:var(--ai-blue)] to-[color:var(--ai-purple)] rounded-full blur-lg opacity-40 group-hover:opacity-60 transition-opacity duration-300 animate-pulse"></div>
              <div className="absolute -inset-2 bg-gradient-to-r from-[color:var(--ai-cyan)] to-[color:var(--ai-purple)] rounded-full blur-md opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>

              <motion.img
                src="/images/profile.jpg"
                alt="Profile"
                initial={{ scale: 0.98 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 object-cover rounded-full border-4 border-[color:var(--ai-cyan)]/30 shadow-2xl group-hover:shadow-3xl transition-all duration-300"
              />

              {/* Tech overlay */}
              <div className="absolute inset-0 rounded-full border-2 border-cyan-400/20 group-hover:border-cyan-400/40 transition-colors duration-300"></div>
            </motion.div>

            {/* Removed Aramco card as requested; reserved space for profile visual */}
            <div className="hidden md:block w-56 h-56" />
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToAbout}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-cyan-300/70 hover:text-cyan-300 transition-colors duration-300 animate-bounce"
        >
          <ChevronDown size={32} />
        </button>
      </div>
    </section>
  );
};

export default Hero;
