import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const DATA = {
  'leap-2025': {
    title: 'Attended LEAP',
    year: '2025',
    img: '/img/leap.jpeg',
    details: 'Attended LEAP conference in 2025 focusing on AI innovation and industry collaborations. Networked with leading vendors and participated in panel discussions.'
  },
  'poc-lenovo': {
    title: 'POC with Lenovo',
    year: '2024-25',
    img: '/img/lenovo.jpeg',
    details: 'Led a proof-of-concept with Lenovo exploring edge AI deployments for enterprise retail and device management. Demonstrated latency improvements and model optimization strategies.'
  },
  'aramco-meetings-2025': {
    title: 'Meetings at Aramco headquarters',
    year: '2025',
    img: '/img/aramco.jpg',
    details: 'Series of strategic meetings at Aramco HQ covering integrations of autonomous agents in operations. Discussed pilot scope, compliance, and industrial integrations. (Dummy content)'
  }
};

const AchievementDetails = () => {
  const { slug } = useParams();
  const item = slug ? DATA[slug] : undefined;

  if (!item) {
    return (
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold">Achievement not found</h2>
          <Link to="/" className="text-cyan-500 mt-4 inline-block">Back home</Link>
        </div>
      </section>
    );
  }

  const { demoEnabled } = useDemoAnim();

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-slate-900 text-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: (demoEnabled ? 36 : 18), scale: (demoEnabled ? 0.98 : 0.99) }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: (demoEnabled ? 0.8 : 0.6) }} className="rounded-2xl overflow-hidden bg-white/5 border border-white/10 p-8">
          <div className="w-full h-64 rounded-lg overflow-hidden mb-6">
            <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
          </div>
          <h1 className="text-3xl font-bold mb-2">{item.title}</h1>
          <p className="text-sm text-cyan-300 mb-4">{item.year}</p>
          <p className="text-gray-200 leading-relaxed">{item.details}</p>
          <div className="mt-6">
            <Link to="/" className="text-cyan-300">← Back</Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AchievementDetails;
