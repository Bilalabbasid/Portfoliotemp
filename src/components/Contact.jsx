import React from 'react';
import { Mail, Github, Linkedin, Brain, Network } from 'lucide-react';

const Contact = () => {
  const contacts = [
    {
      type: 'Email',
      value: 'shammas.sj@gmail.com',
      href: 'mailto:shammas.sj@gmail.com',
      icon: <Mail size={24} />,
      color: 'blue',
      description: 'Direct AI collaboration inquiries'
    },
    {
      type: 'LinkedIn',
      value: 'linkedin.com/in/shammas-javed',
      href: 'https://www.linkedin.com/in/shammas-javed/',
      icon: <Linkedin size={24} />,
      color: 'blue',
      description: 'Professional AI network'
    },
    {
      type: 'GitHub',
      value: 'github.com/Shammasjaved',
      href: 'https://github.com/Shammasjaved',
      icon: <Github size={24} />,
      color: 'slate',
      description: 'AI projects & repositories'
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      blue: {
        bg: 'bg-gradient-to-r from-cyan-500 to-blue-500',
        text: 'text-cyan-500',
        hover: 'hover:from-cyan-400 hover:to-blue-400'
      },
      slate: {
        bg: 'bg-gradient-to-r from-slate-600 to-gray-600',
        text: 'text-slate-700',
        hover: 'hover:from-slate-500 hover:to-gray-500'
      }
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 via-black to-slate-900 relative overflow-hidden">
      {/* AI Matrix Background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1000 1000">
          <defs>
            <pattern id="matrix" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <text x="30" y="30" textAnchor="middle" dominantBaseline="middle" fontSize="8" fill="currentColor" className="text-cyan-400" opacity="0.6">
                AI
                <animate attributeName="opacity" values="0.2;0.8;0.2" dur="5s" repeatCount="indefinite" />
              </text>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#matrix)" />
        </svg>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Network className="text-[color:var(--ai-cyan)]" size={40} />
              <h2 className="text-4xl sm:text-5xl font-bold text-white">
                Connect
              </h2>
            </div>
            <p className="text-xl text-slate-300 mt-2">Let's Connect</p>
            <div className="w-24 h-1 bg-gradient-to-r from-[color:var(--ai-cyan)] to-[color:var(--ai-purple)] mx-auto rounded-full"></div>
            <p className="text-xl text-slate-300 mt-6 max-w-2xl mx-auto">
              Ready to build the future with AI? Let's collaborate on intelligent solutions that transform businesses.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {contacts.map((contact, index) => {
              const colorClasses = getColorClasses(contact.color);
              return (
                <a
                  key={index}
                  href={contact.href}
                  target={contact.href.startsWith('http') ? '_blank' : undefined}
                  rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:bg-white/10 relative overflow-hidden"
                >
                  {/* Tech glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="text-center space-y-4">
                    <div className={`relative w-16 h-16 ${colorClasses.bg} ${colorClasses.hover} rounded-2xl flex items-center justify-center mx-auto text-white group-hover:scale-110 transition-all duration-300 shadow-lg`}>
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-purple-400/20 rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      {contact.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">
                        {contact.type}
                      </h3>
                      <p className="text-slate-300 text-sm mb-3">
                        {contact.description}
                      </p>
                      <p className="text-cyan-400 font-mono text-sm break-all">
                        {contact.value}
                      </p>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="relative bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 rounded-2xl p-8 shadow-xl overflow-hidden">
              {/* AI Circuit overlay */}
              <div className="absolute inset-0 opacity-20">
                <svg className="w-full h-full" viewBox="0 0 400 200">
                  <path d="M0,100 Q100,50 200,100 T400,100" stroke="currentColor" strokeWidth="1" fill="none" className="text-white" opacity="0.3" />
                  <circle cx="100" cy="75" r="3" fill="currentColor" className="text-white" opacity="0.5" />
                  <circle cx="300" cy="125" r="3" fill="currentColor" className="text-white" opacity="0.5" />
                </svg>
              </div>
              
              <div className="flex items-center justify-center gap-3 mb-4">
                <Brain className="text-white animate-pulse" size={32} />
                <h3 className="text-2xl font-bold text-white">
                  Ready to Build AI Solutions?
                </h3>
              </div>
              <p className="text-cyan-100 text-lg mb-6 max-w-2xl mx-auto">
                From autonomous agents to enterprise AI automation - let's transform your business with intelligent solutions.
              </p>
              <a
                href="mailto:shammas.sj@gmail.com"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-cyan-600 font-semibold rounded-xl hover:bg-cyan-50 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl border border-cyan-200/50"
              >
                <Mail size={20} />
                Start AI Project
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
