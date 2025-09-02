import React from 'react';
import { GraduationCap, Calendar, Brain, Cpu } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'MS Electrical Engineering',
      specialization: 'AI and Autonomous Systems',
      institution: 'NUST',
      year: '2025',
      type: 'Masters',
      icon: <Brain size={20} className="text-white" />
    },
    {
      degree: 'BS Electrical Engineering',
      specialization: 'Electronics',
      institution: 'Air University',
      year: '2021',
      type: 'Bachelor\'s',
      icon: <Cpu size={20} className="text-white" />
    }
  ];

  return (
    <section id="education" className="py-20 bg-gradient-to-br from-gray-900 to-slate-800 relative overflow-hidden">
      {/* AI Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1000 1000">
          <defs>
            <pattern id="ai-grid" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
              <circle cx="25" cy="25" r="1" fill="currentColor" className="text-cyan-400">
                <animate attributeName="r" values="1;2;1" dur="4s" repeatCount="indefinite" />
              </circle>
              <line x1="25" y1="0" x2="25" y2="50" stroke="currentColor" strokeWidth="0.3" className="text-cyan-400" opacity="0.3" />
              <line x1="0" y1="25" x2="50" y2="25" stroke="currentColor" strokeWidth="0.3" className="text-cyan-400" opacity="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ai-grid)" />
        </svg>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Education
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full"></div>
          </div>

          <div className="space-y-8">
            {education.map((edu, index) => (
              <div
                key={index}
                className="group bg-white/10 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-cyan-400/20 hover:border-cyan-400/50 hover:bg-white/15"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <div className="flex-shrink-0">
                    <div className="relative w-16 h-16 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-purple-400 rounded-xl blur-sm opacity-50 group-hover:opacity-70 transition-opacity duration-300"></div>
                      <div className="relative flex items-center justify-center">
                        {edu.icon}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-grow space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div>
                        <h3 className="text-2xl font-bold text-white">
                          {edu.degree}
                        </h3>
                        <p className="text-cyan-400 font-medium text-lg">
                          {edu.specialization}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-gray-300">
                        <Calendar size={18} />
                        <span className="font-medium">{edu.year}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-gray-200 font-medium text-lg">
                        {edu.institution}
                      </span>
                      <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm font-medium border border-cyan-400/30">
                        {edu.type}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
