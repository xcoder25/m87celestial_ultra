'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Linkedin, Mail, Twitter, Users } from 'lucide-react';
import { subscribeTeamMembers } from '@/lib/firestore';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatarBg: string;
  initials: string;
  photoUrl?: string;      // Firebase Storage download URL
  linkedin?: string;
  twitter?: string;
  email?: string;
  order?: number;
}

export const INITIAL_TEAM_MEMBERS: TeamMember[] = [
  {
    id: '1',
    name: 'Rotimi Adeyemi',
    role: 'Founder & Chief Executive Officer',
    bio: 'Led the development of secure software and AI solutions for public systems in West Africa and the Gulf region.',
    avatarBg: 'from-orange-500/20 to-purple-600/20 border-orange-500/30 text-orange-500',
    initials: 'RA',
    linkedin: 'https://linkedin.com',
    twitter: 'https://x.com',
    email: 'rotimi@m87celestial.com',
    order: 0,
  },
  {
    id: '2',
    name: 'Damilola Afolabi',
    role: 'Chief Technology Officer',
    bio: 'Created the FloodSense AI system and designed the smart sensors that track water levels instantly.',
    avatarBg: 'from-blue-500/20 to-cyan-500/20 border-blue-500/30 text-blue-500',
    initials: 'DA',
    linkedin: 'https://linkedin.com',
    email: 'damilola@m87celestial.com',
    order: 1,
  },
  {
    id: '3',
    name: 'Yusuf Al-Rashid',
    role: 'Managing Director, Gulf Operations',
    bio: 'Leads our 3D map modeling and power grid monitoring projects with cities in Abu Dhabi and the UAE.',
    avatarBg: 'from-amber-500/20 to-orange-600/20 border-amber-500/30 text-amber-500',
    initials: 'YA',
    linkedin: 'https://linkedin.com',
    email: 'yusuf@m87celestial.com',
    order: 2,
  },
  {
    id: '4',
    name: 'Amina Okonkwo',
    role: 'Lead AI Research & CV Engineer',
    bio: 'Specializes in satellite radar mapping and building highly efficient AI models that run on small devices.',
    avatarBg: 'from-emerald-500/20 to-teal-600/20 border-emerald-500/30 text-emerald-500',
    initials: 'AO',
    linkedin: 'https://linkedin.com',
    email: 'amina@m87celestial.com',
    order: 3,
  },
  {
    id: '5',
    name: 'Taiwo Bankole',
    role: 'Head of Education & Robotics',
    bio: 'Leads AI and robotics classes for schools, preparing students to become future engineers.',
    avatarBg: 'from-rose-500/20 to-pink-600/20 border-rose-500/30 text-rose-500',
    initials: 'TB',
    linkedin: 'https://linkedin.com',
    email: 'taiwo@m87celestial.com',
    order: 4,
  },
  {
    id: '6',
    name: 'Chidi Eze',
    role: 'Senior Geospatial Scientist',
    bio: 'Leads projects that connect satellite feeds with 3D water flow maps to track flood paths.',
    avatarBg: 'from-indigo-500/20 to-violet-600/20 border-indigo-500/30 text-indigo-500',
    initials: 'CE',
    linkedin: 'https://linkedin.com',
    email: 'chidi@m87celestial.com',
    order: 5,
  },
];

export default function TeamSection() {
  const [members, setMembers] = useState<TeamMember[]>(INITIAL_TEAM_MEMBERS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Safety timeout — always stop loading after 3 seconds regardless of Firestore
    const safetyTimer = setTimeout(() => setLoading(false), 3000);

    // Subscribe to real-time Firestore updates
    const unsubscribe = subscribeTeamMembers((firestoreMembers) => {
      if (firestoreMembers.length > 0) {
        setMembers(firestoreMembers);
      } else {
        // Firestore empty — show defaults (pre-seed)
        setMembers(INITIAL_TEAM_MEMBERS);
      }
      setLoading(false);
      clearTimeout(safetyTimer);
    });

    return () => {
      clearTimeout(safetyTimer);
      unsubscribe();
    };
  }, []);


  return (
    <section id="team" className="py-24 relative overflow-hidden bg-slate-50 dark:bg-space-black border-t border-slate-200/80 dark:border-white/5 transition-colors">
      {/* Background glow */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-orange-energy/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-energy/10 border border-orange-energy/20 text-orange-energy text-xs font-mono mb-4 tracking-wider uppercase">
            <Users className="w-3.5 h-3.5" /> OUR LEADERSHIP
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-medium tracking-tight text-cosmic-white mb-4">
            The Engineers &amp; Visionaries Behind M87
          </h2>
          <p className="text-cosmic-white/70 max-w-2xl mx-auto font-sans text-base md:text-lg">
            A team of AI researchers, map scientists, hardware engineers, and secure system designers.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {members.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.21, 1.02, 0.43, 1.01] }}
              className="p-8 rounded-2xl bg-white/80 dark:bg-space-black/60 backdrop-blur-xl border border-slate-200/90 dark:border-white/10 flex flex-col justify-between hover:border-orange-energy/40 shadow-[0_10px_30px_-10px_rgba(79,70,229,0.08)] dark:shadow-none transition-all duration-300 relative group"
            >
              <div className="space-y-5">
                {/* Avatar — show photo if available, else gradient initials */}
                <div className="flex items-center justify-between">
                  <div className={`w-16 h-16 rounded-2xl overflow-hidden bg-gradient-to-br ${member.avatarBg} border flex items-center justify-center font-display font-bold text-xl shadow-inner group-hover:scale-105 transition-transform duration-300`}>
                    {member.photoUrl ? (
                      <img src={member.photoUrl} alt={member.name} className="w-full h-full object-cover" />
                    ) : (
                      member.initials
                    )}
                  </div>
                  <span className="text-[10px] font-mono text-cosmic-white/40 border border-slate-200 dark:border-white/5 px-2.5 py-1 rounded-full uppercase">
                    Core Exec
                  </span>
                </div>

                {/* Info */}
                <div>
                  <h3 className="text-xl font-display font-bold text-cosmic-white group-hover:text-orange-energy transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-xs font-mono text-orange-energy font-medium mt-1">
                    {member.role}
                  </p>
                  <p className="text-xs text-cosmic-white/70 font-sans leading-relaxed mt-3">
                    {member.bio}
                  </p>
                </div>
              </div>

              {/* Social / Contact Links */}
              <div className="flex items-center gap-3 border-t border-slate-200/80 dark:border-white/5 pt-5 mt-6">
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-orange-energy hover:text-white text-cosmic-white/60 transition-colors"
                    aria-label={`${member.name} LinkedIn`}
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                {member.twitter && (
                  <a
                    href={member.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-orange-energy hover:text-white text-cosmic-white/60 transition-colors"
                    aria-label={`${member.name} Twitter`}
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                )}
                {member.email && (
                  <a
                    href={`mailto:${member.email}`}
                    className="p-2 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-orange-energy hover:text-white text-cosmic-white/60 transition-colors ml-auto"
                    aria-label={`Email ${member.name}`}
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
