import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProjectBySlug } from '../data/projects.js';

const ProjectDetails = () => {
  const { slug } = useParams();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return (
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold">Project not found</h2>
          <p className="mt-4">The project you are looking for does not exist.</p>
          <Link to="/" className="mt-4 inline-block text-cyan-500">Back home</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-slate-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white/5 rounded-2xl border border-white/10 overflow-hidden shadow-lg">
          <div className="p-8">
          {project.image && (
            <div className="w-full h-64 rounded-xl overflow-hidden mb-6 relative">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>
          )}
            <h1 className="text-3xl font-bold mb-4">{project.title}</h1>
            <p className="text-cyan-300 mb-4">{project.client} — {project.description}</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold text-lg">Features</h3>
            <ul className="list-disc ml-6 mt-2 text-gray-200">
              {project.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold text-lg">Tech Stack</h3>
            <div className="flex flex-wrap gap-2 mt-2">
              {project.tech.map((t, i) => (
                <span key={i} className="px-3 py-1 bg-cyan-500/20 text-cyan-200 rounded-full text-sm">{t}</span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg">Outcome</h3>
            <p className="mt-2 text-gray-200">Delivered a proof-of-concept demonstrating the project capabilities with simulated metrics and outcomes (dummy content).</p>
          </div>

          <div className="mt-6">
            <Link to="/" className="text-cyan-300">← Back</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetails;
