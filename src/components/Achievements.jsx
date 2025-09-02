import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useDemoAnim } from '../contexts/AnimationDemoContext.jsx';

const Achievements = () => {
  const { demoEnabled } = useDemoAnim();

  const items = [
    { slug: 'leap-2025', title: 'Attended LEAP', years: '2025', img: '/img/leap.jpeg' },
    { slug: 'poc-lenovo', title: 'POC with Lenovo', years: '2024-25', img: '/img/lenovo.jpeg' },
    { slug: 'aramco-meetings-2025', title: 'Meetings at Aramco headquarters', years: '2025', img: '/img/aramco.jpg' }
  ];

  return (
    <section id="achievements" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800">Achievements</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {items.map((it, idx) => (
            <Link key={it.slug} to={`/achievements/${it.slug}`} className="group block">
              <motion.div whileHover={{ y: (demoEnabled ? -18 : -10), scale: (demoEnabled ? 1.06 : 1.02) }} animate={demoEnabled ? { scale: [1, 1.02, 1] } : undefined} transition={{ repeat: demoEnabled ? Infinity : 0, duration: demoEnabled ? 1.8 : 0.01 }} className="bg-white/95 p-8 rounded-3xl shadow-lg border border-cyan-200/10 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-full h-56 md:h-52 rounded-xl mb-5 overflow-hidden relative">
                  <img src={it.img} alt={it.title} className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105" />
                  {/* subtle bottom gradient for text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none"></div>
                  {/* small badge in the bottom-left of the image */}
                  <div className="absolute left-3 bottom-3 bg-white/90 text-slate-800 text-sm px-3 py-1 rounded-md backdrop-blur-sm shadow-sm">
                    {it.years}
                  </div>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 mb-1">{it.title}</h3>
                <p className="text-sm text-slate-600">{it.years}</p>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
