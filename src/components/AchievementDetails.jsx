import React from 'react';
import { useParams, Link } from 'react-router-dom';

const DATA = {
  'leap-2025': {
    title: 'Attended LEAP',
    year: '2025',
    img: '/img/leap.jpeg',
    location: 'Riyadh, Saudi Arabia',
    details: 'Attended LEAP conference in 2025 focusing on AI innovation and industry collaborations. Networked with leading vendors and participated in panel discussions.',
    highlights: [
      'Panel: Scaling AI in the enterprise',
      'Demoed autonomous agent prototype to partners',
      'Accepted into the LEAP startup showcase'
    ]
  },
  'poc-lenovo': {
    title: 'POC with Lenovo',
    year: '2024-25',
    img: '/img/lenovo.jpeg',
    location: 'Hybrid — Remote & On-site',
    details: 'Led a proof-of-concept with Lenovo exploring edge AI deployments for enterprise retail and device management. Demonstrated latency improvements and model optimization strategies.',
    highlights: [
      'Edge TPU integration for low-latency inference',
      'Benchmark: 30% reduction in average response time',
      'Delivered deployment guide and optimization notes'
    ]
  },
  'aramco-meetings-2025': {
    title: 'Meetings at Aramco headquarters',
    year: '2025',
    img: '/img/aramco.jpg',
    location: 'Dhahran, Saudi Arabia',
    details: 'Series of strategic meetings at Aramco HQ covering integrations of autonomous agents in operations. Discussed pilot scope, compliance, and industrial integrations. (Dummy content)',
    highlights: [
      'Scoping workshops with operations teams',
      'Compliance & security briefing with legal',
      'Proposed pilot architecture for autonomous agents'
    ]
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

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-slate-900 text-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="rounded-2xl overflow-hidden bg-white/5 border border-white/10 p-8 text-left">
          <h1 className="text-3xl font-bold mb-2">{item.title}</h1>
          <p className="text-sm text-cyan-300 mb-4">{item.year}</p>
          <p className="text-gray-200 leading-relaxed">{item.details}</p>
          {item.location && <p className="text-sm text-slate-400 mt-3">Location: <span className="text-cyan-300">{item.location}</span></p>}
          {item.highlights && (
            <div className="mt-4">
              <h3 className="font-semibold text-lg">Highlights</h3>
              <ul className="list-disc list-inside mt-2 text-gray-200">
                {item.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-6">
            <Link to="/" className="text-cyan-300">← Back</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementDetails;
