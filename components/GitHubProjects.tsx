'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Github,
  ExternalLink,
  Star,
  GitFork,
  Code2,
  Brain,
  Hospital,
  GraduationCap,
  Scale,
  Globe,
  ArrowRight,
} from 'lucide-react';

const PROJECTS = [
  {
    name: 'Lawtronic Technologies',
    repo: 'lawtrn-tech',
    description:
      'Full-stack company platform for Lawtronic Technologies Ltd — featuring a public marketing site, project showcase, research center, learning hub, community hub, blog, and a hidden Firebase-authenticated admin dashboard for managing all content.',
    tags: ['React 18', 'TypeScript', 'Firebase', 'Tailwind CSS', 'Vite'],
    category: 'Legal Tech · Enterprise SaaS',
    icon: Scale,
    color: 'from-indigo-500/20 to-violet-600/20',
    accent: '#818cf8',
    githubUrl: 'https://github.com/xcoder25/lawtrn-tech',
    liveUrl: 'https://lawtrn-tech.vercel.app',
    language: 'TypeScript',
    highlight: 'Full-stack CMS + Hidden Admin Panel',
  },
  {
    name: 'Hospi Smart AI',
    repo: 'hospi-smart-ai',
    description:
      'AI-powered smart hospital management system leveraging machine learning for intelligent patient triage, clinical workflow automation, and real-time health monitoring analytics integrated into hospital infrastructure.',
    tags: ['Python', 'Machine Learning', 'AI/ML', 'Healthcare', 'API'],
    category: 'Healthcare AI · Smart Systems',
    icon: Brain,
    color: 'from-emerald-500/20 to-teal-600/20',
    accent: '#34d399',
    githubUrl: 'https://github.com/xcoder25/hospi-smart-ai',
    liveUrl: null,
    language: 'Python',
    highlight: 'AI-Powered Patient Triage Engine',
  },
  {
    name: 'Ibom Smart Hospital',
    repo: 'ibom-smart-hospital',
    description:
      'Comprehensive smart hospital infrastructure platform engineered for Ibom State, featuring intelligent ward management, automated resource allocation, patient flow dashboards, and integrated telemedicine capabilities.',
    tags: ['Next.js', 'TypeScript', 'Healthcare', 'IoT', 'Dashboard'],
    category: 'Smart Infrastructure · Healthcare',
    icon: Hospital,
    color: 'from-sky-500/20 to-blue-600/20',
    accent: '#38bdf8',
    githubUrl: 'https://github.com/xcoder25/ibom-smart-hospital',
    liveUrl: null,
    language: 'TypeScript',
    highlight: 'Smart Ward & Resource Management',
  },
  {
    name: 'Code-X Academy',
    repo: 'Code-X',
    description:
      'A high-performance software engineering academy platform delivering structured coding curricula, live project-based learning tracks, mentor-led cohort sessions, and career pathway programs for the next generation of African developers.',
    tags: ['Next.js 15', 'TypeScript', 'Firebase', 'Education', 'SaaS'],
    category: 'EdTech · Software Academy',
    icon: GraduationCap,
    color: 'from-orange-500/20 to-amber-600/20',
    accent: '#fb923c',
    githubUrl: 'https://github.com/xcoder25/Code-X',
    liveUrl: 'https://code-x-lime.vercel.app',
    language: 'TypeScript',
    highlight: 'Next-Gen Developer Academy',
  },
];

const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  Python: '#3b82f6',
  JavaScript: '#f59e0b',
};

export default function GitHubProjects() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="github-projects"
      className="py-28 relative overflow-hidden bg-slate-50 dark:bg-[#06060c] border-t border-slate-200/80 dark:border-white/5 transition-colors"
    >
      {/* Subtle grid overlay */}
      <div className="absolute inset-0 tech-grid-bg opacity-30 pointer-events-none" />

      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto space-y-4"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1a1a2e] dark:bg-white/5 border border-indigo-500/30 text-indigo-400 text-xs font-mono tracking-widest uppercase">
            <Github className="w-3.5 h-3.5" />
            Open Source · github.com/xcoder25
          </span>

          <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight text-slate-900 dark:text-cosmic-white">
            Outstanding{' '}
            <span className="text-orange-energy">Projects</span>
          </h2>
          <p className="text-sm md:text-base text-slate-600 dark:text-cosmic-white/65 leading-relaxed">
            Real-world systems built and shipped — from AI-powered smart hospitals and full-stack
            enterprise SaaS platforms to next-generation developer academies.
          </p>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PROJECTS.map((project, i) => {
            const Icon = project.icon;
            const isHovered = hovered === i;

            return (
              <motion.div
                key={project.repo}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="group relative rounded-3xl border border-slate-200/80 dark:border-white/8 bg-white/90 dark:bg-white/[0.03] backdrop-blur-xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-black/10 dark:hover:shadow-black/40 transition-all duration-500 hover:-translate-y-1"
              >
                {/* Gradient background on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                />

                {/* Glowing top border on hover */}
                <div
                  className="absolute top-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)` }}
                />

                <div className="relative p-7 flex flex-col h-full gap-5">

                  {/* Top row: icon + category + language badge */}
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className="p-3 rounded-2xl border transition-colors duration-300"
                      style={{
                        background: `${project.accent}15`,
                        borderColor: `${project.accent}30`,
                        color: project.accent,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex flex-col items-end gap-1.5">
                      {/* Language dot */}
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ background: LANG_COLORS[project.language] ?? '#94a3b8' }}
                        />
                        <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                          {project.language}
                        </span>
                      </div>
                      {/* Highlight badge */}
                      <span
                        className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full border"
                        style={{
                          color: project.accent,
                          borderColor: `${project.accent}30`,
                          background: `${project.accent}10`,
                        }}
                      >
                        {project.highlight}
                      </span>
                    </div>
                  </div>

                  {/* Category label */}
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500">
                      {project.category}
                    </span>
                    <h3
                      className="text-xl font-bold font-display text-slate-900 dark:text-cosmic-white mt-1 transition-colors duration-300"
                      style={isHovered ? { color: project.accent } : {}}
                    >
                      {project.name}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-600 dark:text-cosmic-white/65 leading-relaxed font-sans flex-1">
                    {project.description}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-cosmic-white/70 border border-slate-200/80 dark:border-white/8"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 pt-2 border-t border-slate-100 dark:border-white/5">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-cosmic-white transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      View Source
                    </a>

                    {project.liveUrl && (
                      <>
                        <span className="text-slate-300 dark:text-white/10">·</span>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs font-mono transition-colors"
                          style={{ color: project.accent }}
                        >
                          <Globe className="w-3.5 h-3.5" />
                          Live Demo
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      </>
                    )}

                    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowRight className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View All on GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center"
        >
          <a
            href="https://github.com/xcoder25"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] hover:border-orange-energy/50 hover:bg-orange-energy/5 text-slate-700 dark:text-cosmic-white/80 hover:text-orange-energy text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 backdrop-blur-md shadow-sm"
          >
            <Github className="w-4 h-4" />
            View All Projects on GitHub
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
