import React from 'react';
import { Code, Cloud, Brain, Zap, Settings } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <Code className="text-cyan-400" size={24} />,
      skills: ['Python', 'C++'],
      color: 'cyan'
    },
    {
      title: 'Frameworks & Libraries',
      icon: <Brain className="text-purple-400" size={24} />,
      skills: ['TensorFlow', 'PyTorch', 'Flask', 'FastAPI'],
      color: 'purple'
    },
    {
      title: 'Cloud & Tools',
      icon: <Cloud className="text-blue-400" size={24} />,
      skills: ['GCP', 'AWS', 'Docker', 'Hugging Face', 'Postman', 'GitHub'],
      color: 'blue'
    },
    {
      title: 'Expertise',
      icon: <Zap className="text-green-400" size={24} />,
      skills: ['AI', 'ML', 'Neural Networks', 'Automation', 'APIs', 'Cloud Computing'],
      color: 'green'
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      cyan: 'from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700',
      purple: 'from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700',
      blue: 'from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
      green: 'from-green-500 to-green-600 hover:from-green-600 hover:to-green-700',
    };
    return colorMap[color] || colorMap.cyan;
  };

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-slate-50 to-purple-50/30 relative overflow-hidden">
      {/* AI Neural Network Background */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 800 600">
          <defs>
            <pattern id="neural-net" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <g className="text-cyan-400">
                <circle cx="20" cy="20" r="2" fill="currentColor" opacity="0.6">
                  <animate attributeName="opacity" values="0.3;0.8;0.3" dur="3s" repeatCount="indefinite" />
                </circle>
                <circle cx="60" cy="20" r="2" fill="currentColor" opacity="0.6">
                  <animate attributeName="opacity" values="0.8;0.3;0.8" dur="3s" repeatCount="indefinite" />
                </circle>
                <circle cx="40" cy="60" r="2" fill="currentColor" opacity="0.6">
                  <animate attributeName="opacity" values="0.5;1;0.5" dur="3s" repeatCount="indefinite" />
                </circle>
                <line x1="20" y1="20" x2="60" y2="20" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
                <line x1="20" y1="20" x2="40" y2="60" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
                <line x1="60" y1="20" x2="40" y2="60" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#neural-net)" />
        </svg>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
              <Settings className="text-[color:var(--ai-cyan)] animate-spin" size={40} style={{ animationDuration: '8s' }} />
              <h2 className="text-4xl sm:text-5xl font-bold text-slate-800">
                AI Tech Stack
              </h2>
            </div>
            <p className="text-xl text-slate-600 mt-2">Technical Skills</p>
            <div className="w-24 h-1 bg-gradient-to-r from-[color:var(--ai-cyan)] to-[color:var(--ai-purple)] mx-auto rounded-full"></div>
            <p className="text-xl text-slate-600 mt-6 max-w-2xl mx-auto">
              Advanced AI technologies and frameworks powering intelligent solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, index) => (
              <div
                key={index}
                className="group bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-cyan-200/50 hover:border-cyan-400/70 hover:bg-white/90 relative overflow-hidden"
              >
                {/* Tech pattern overlay */}
                <div className="absolute top-0 right-0 w-24 h-24 opacity-10">
                  <svg viewBox="0 0 100 100" className="w-full h-full text-cyan-500">
                    <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="1">
                      <animate attributeName="r" values="15;25;15" dur="4s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="50" cy="50" r="10" fill="currentColor" opacity="0.3" />
                  </svg>
                </div>
                
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300 border border-cyan-400/30">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-purple-400/10 rounded-xl blur-sm group-hover:opacity-70 transition-opacity duration-300"></div>
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className={`px-4 py-2 bg-gradient-to-r ${getColorClasses(category.color)} text-white rounded-lg font-medium shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 cursor-default border border-white/20 hover:border-white/40`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
