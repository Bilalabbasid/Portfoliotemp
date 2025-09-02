import React from 'react';
import { Zap, Target, Brain, Cpu, Network } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects.js';
import { motion } from 'framer-motion';
import { useDemoAnim } from '../contexts/AnimationDemoContext.jsx';
import { SpringCard } from './SpringAnimations.jsx';

const Projects = () => {
  const { demoEnabled } = useDemoAnim();
  
  // using shared data from ../data/projects.js
  const iconMap = [
    <Brain className="text-cyan-400" size={24} />,
    <Network className="text-purple-400" size={24} />,
    <Cpu className="text-blue-400" size={24} />,
    <Target className="text-green-400" size={24} />,
    <Zap className="text-yellow-400" size={24} />,
    <Brain className="text-white" size={24} />
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 relative overflow-hidden">
      {/* AI Circuit Background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1200 800">
          <defs>
            <pattern id="circuit-board" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              <g className="text-cyan-400">
                <circle cx="60" cy="60" r="3" fill="currentColor">
                  <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
                </circle>
                <path d="M60,0 L60,120 M0,60 L120,60" stroke="currentColor" strokeWidth="1" opacity="0.2" />
                <path d="M30,30 L90,30 L90,90 L30,90 Z" stroke="currentColor" strokeWidth="0.5" opacity="0.3" fill="none" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit-board)" />
        </svg>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Brain className="text-[color:var(--ai-cyan)]" size={40} />
              <h2 className="text-4xl sm:text-5xl font-bold text-white">
                AI Projects
              </h2>
            </div>
            <p className="text-xl text-gray-300 mt-2">Featured Projects</p>
            <div className="w-24 h-1 bg-gradient-to-r from-[color:var(--ai-cyan)] to-[color:var(--ai-purple)] mx-auto rounded-full"></div>
            <p className="text-xl text-gray-300 mt-6 max-w-2xl mx-auto">
              Innovative AI solutions delivering real-world impact for enterprise clients
            </p>
          </div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.07 } }
            }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
          >
                {projects.map((project, index) => (
                  <SpringCard key={project.slug} demoEnabled={demoEnabled} className="group h-full">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="block h-full bg-white/10 backdrop-blur-sm rounded-2xl shadow-lg transition-all duration-300 overflow-hidden border border-cyan-400/20 hover:border-cyan-400/50 hover:bg-white/15"
                    >
                      <div className="p-6 h-full flex flex-col">
              <div className="flex items-center gap-4 mb-4">
                        <div className="relative w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-cyan-400/30">
                          <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-purple-400/10 rounded-xl blur-sm group-hover:opacity-70 transition-opacity duration-300"></div>
                          {iconMap[index % iconMap.length]}
                        </div>
                        <div className="flex-grow">
                          <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                            {project.title}
                          </h3>
                          <p className="text-sm text-cyan-400 font-medium">
                            {project.client}
                          </p>
                        </div>
                      </div>

                      <p className="text-gray-300 leading-relaxed mb-4 flex-grow">
                        {project.description}
                      </p>

                      <div className="space-y-3 mt-auto">
                        <h4 className="text-sm font-semibold text-gray-200 uppercase tracking-wide flex items-center gap-2">
                          <Cpu size={14} className="text-cyan-400" />
                          Key Features
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {project.features.map((feature, featureIndex) => (
                            <span
                              key={featureIndex}
                              className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm font-medium hover:bg-cyan-500/30 hover:text-cyan-200 transition-colors duration-200 border border-cyan-400/30"
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                      </div>
                    </Link>
                  </SpringCard>
                ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
