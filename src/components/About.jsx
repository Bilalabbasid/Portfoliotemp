import React from 'react';
import { Brain, Cpu, Zap, Target } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-4">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-slate-600 leading-relaxed">
                Results-driven Artificial Intelligence Engineer with 2+ years of experience in autonomous agents, 
                LLM-powered automation, and scalable AI solutions.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Experienced in leading projects, collaborating with cross-functional teams, and delivering 
                production-ready AI applications that drive business value and operational efficiency.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center gap-2 text-slate-700">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
                  <span className="font-medium">2+ Years Experience</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse delay-300"></div>
                  <span className="font-medium">AI & Automation Expert</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse delay-700"></div>
                  <span className="font-medium">Enterprise Solutions</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              {/* AI-themed background pattern */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 rounded-2xl"></div>
              <div className="absolute inset-0 opacity-20">
                <svg className="w-full h-full" viewBox="0 0 400 400">
                  <defs>
                    <pattern id="circuit" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M20,0 L20,40 M0,20 L40,20" stroke="currentColor" strokeWidth="0.5" className="text-cyan-400" opacity="0.3" />
                      <circle cx="20" cy="20" r="1" fill="currentColor" className="text-cyan-400" opacity="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#circuit)" />
                </svg>
              </div>
              
              <div className="relative bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-cyan-200/50 hover:border-cyan-300/70 transition-all duration-300">
                <div className="flex items-center gap-3 mb-6">
                  <Brain className="text-cyan-600" size={28} />
                  <h3 className="text-2xl font-bold text-slate-800">AI Focus Areas</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Cpu size={16} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-700">Autonomous Agents</h4>
                      <p className="text-slate-600 text-sm">Self-operating AI systems with decision-making capabilities</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Zap size={16} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-700">LLM Integration</h4>
                      <p className="text-slate-600 text-sm">Advanced language models powering intelligent workflows</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Target size={16} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-700">Enterprise AI</h4>
                      <p className="text-slate-600 text-sm">Production-ready AI systems for enterprise automation</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
