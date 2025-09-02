import React from 'react';
import { Briefcase, Calendar, MapPin, Zap, Users, Target, Brain } from 'lucide-react';

const Experience = () => {
  const achievements = [
    'Led AI-powered automation agent development for Windows & web environments',
    'Designed task decomposition with LLMs/VLMs for enterprise workflows',
    'Collaborated with clients like Lenovo, Qualcomm, Aramco',
    'Integrated proprietary Large Action Models (LAM) for Excel & business apps'
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-slate-50 to-cyan-50/30 relative overflow-hidden">
      {/* Tech background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 border border-cyan-400 rounded-full animate-spin" style={{ animationDuration: '20s' }}></div>
        <div className="absolute bottom-10 right-10 w-48 h-48 border border-purple-400 rounded-full animate-spin" style={{ animationDuration: '30s', animationDirection: 'reverse' }}></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 border border-blue-400 rounded-full animate-pulse"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-4">
              Experience
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full"></div>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 to-purple-500"></div>
            
            <div className="space-y-8">
              <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-cyan-200/50 hover:border-cyan-400/70 md:ml-16 hover:bg-white/90">
                {/* Timeline dot */}
                <div className="hidden md:block absolute left-[-2.75rem] top-8 w-4 h-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full border-4 border-white shadow-lg group-hover:scale-125 transition-transform duration-300">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full blur-sm opacity-50 group-hover:opacity-70 transition-opacity duration-300"></div>
                </div>
                
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 mb-2">
                        <Brain className="text-cyan-600" size={24} />
                        <span className="px-2 py-1 bg-cyan-100 text-cyan-700 rounded-full text-xs font-medium">AI ROLE</span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-slate-800">
                        Senior Artificial Intelligence Engineer
                      </h3>
                      <p className="text-xl text-cyan-600 font-semibold">
                        Agile Loop
                      </p>
                    </div>
                    <div className="flex flex-col sm:items-end gap-2">
                      <div className="flex items-center gap-2 text-slate-600">
                        <Calendar size={18} />
                        <span className="font-medium">June 2023 – Present</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <MapPin size={18} />
                        <span className="font-medium">Remote</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-slate-700 flex items-center gap-2">
                      <Zap size={20} className="text-cyan-600" />
                      Key Achievements
                    </h4>
                    <div className="grid gap-4">
                      {achievements.map((achievement, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 group/item hover:bg-cyan-50/50 p-4 rounded-xl transition-all duration-200 border border-transparent hover:border-cyan-200/50"
                        >
                          <div className="w-2 h-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full mt-2 flex-shrink-0 group-hover/item:scale-125 transition-transform duration-200"></div>
                          <p className="text-slate-700 leading-relaxed group-hover/item:text-slate-800 transition-colors duration-200">
                            {achievement}
                          </p>
                        </div>
                      ))}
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

export default Experience;
