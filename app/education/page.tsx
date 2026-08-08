'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Cpu, 
  Award, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Download, 
  User, 
  Mail, 
  Building, 
  Phone, 
  MessageSquare, 
  Users, 
  Check, 
  GraduationCap, 
  Laptop, 
  Boxes, 
  FileText, 
  X,
  ChevronRight
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import M87Chatbot from '@/components/M87Chatbot';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

// Curriculum data snapshots
const CURRICULUM_LEVELS = [
  {
    level: 'Foundation',
    title: 'Visual Logic & Physical Computing',
    age: 'Ages 4-8',
    icon: Boxes,
    skills: ['Logical Block Programming', 'Sequencing & Algorithms', 'Basic Electrical Conductivity', 'Simple Machines & Gears'],
    tech: 'Scratch Jr, LEGO Education, Modular Blocks'
  },
  {
    level: 'Intermediate',
    title: 'Embedded Systems & Real Languages',
    age: 'Ages 9-13',
    icon: Laptop,
    skills: ['Text-based Coding (Python/C++)', 'Microcontroller Fundamentals', 'Sensor Input/Output Integration', 'Structured Project Work'],
    tech: 'Arduino, BBC micro:bit, Python IDEs'
  },
  {
    level: 'Advanced',
    title: 'Autonomous Robotics & Applied AI',
    age: 'Ages 14-18',
    icon: Cpu,
    skills: ['Computer Vision Applications', 'Autonomous Pathfinding & Navigation', 'IoT & Smart System Controls', 'Machine Learning Foundations'],
    tech: 'Raspberry Pi, ESP32, OpenCV, TensorFlow Lite'
  }
];

// Benefits data
const BENEFITS = {
  schools: [
    { title: 'Market Differentiation', desc: 'Position your school as a tier-one technology hub, attracting tech-forward families.' },
    { title: 'Curriculum Compliance', desc: 'Fully align with the new secondary education directives for AI, robotics, and coding.' },
    { title: 'Staff Development', desc: 'Empower your teachers with professional orientation and modern technological instruction.' }
  ],
  students: [
    { title: 'Future-Ready Skills', desc: 'Master core coding and engineering foundations before entering university.' },
    { title: 'Critical Problem Solving', desc: 'Develop analytical and spatial-mechanic capabilities through hands-on troubleshooting.' },
    { title: 'Academic Credentials', desc: 'Build an impressive portfolio of functional physical models and digital showcases.' }
  ],
  parents: [
    { title: 'Visible Outcomes', desc: 'Watch your children build real-world systems, apps, and autonomous robots.' },
    { title: 'Global Readiness', desc: 'Prepare your children for international robotics competitions and olympiads.' },
    { title: 'Structured Progression', desc: 'Receive detailed quarterly dashboards tracking code competence and design skills.' }
  ]
};

export default function EducationPage() {
  const [activeTab, setActiveTab] = useState<'schools' | 'students' | 'parents'>('schools');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    schoolName: '',
    contactName: '',
    role: '',
    phone: '',
    email: '',
    studentsCount: '',
    program: 'Both',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API Submission
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setIsModalOpen(false);
      setFormData({
        schoolName: '',
        contactName: '',
        role: '',
        phone: '',
        email: '',
        studentsCount: '',
        program: 'Both',
        message: ''
      });
    }, 3000);
  };

  const handleWhatsAppRedirect = () => {
    const message = `Hello M87! I would like to book an AI & Robotics pilot program for our school. 
School: ${formData.schoolName || 'Private School'}
Contact: ${formData.contactName || 'Proprietor'}
Phone: ${formData.phone || ''}
Preferred Track: ${formData.program}`;
    
    window.open(`https://wa.me/2347066538818?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="relative min-h-screen bg-[#f8fafc] dark:bg-space-black text-cosmic-white overflow-hidden transition-colors duration-700">
      
      {/* High-tech ambient grid backdrop */}
      <div className="fixed inset-0 tech-grid-bg pointer-events-none z-0 opacity-50" />

      {/* Background Ambience */}
      <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-b from-orange-energy/5 via-transparent to-transparent pointer-events-none z-0" />
      <div className="absolute -top-[200px] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-orange-energy/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-electric-blue/5 rounded-full blur-[140px] pointer-events-none z-0" />

      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-36 px-6 max-w-7xl mx-auto z-10 flex flex-col items-center text-center">
        
        {/* Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-energy/10 border border-orange-energy/20 text-orange-energy text-xs font-mono tracking-widest uppercase mb-8"
        >
          <Sparkles className="w-3.5 h-3.5" /> Next-Generation STEM Education
        </motion.div>

        {/* Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl md:text-7xl font-display font-medium tracking-tight leading-tight max-w-5xl"
        >
          AI &amp; Robotics Programmes <br />
          <span className="text-orange-energy font-bold relative drop-shadow-[0_0_30px_rgba(255,122,26,0.15)]">
            for Tomorrow&apos;s Leaders
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0, delay: 0.3 }}
          className="text-cosmic-white/70 max-w-3xl mt-6 text-base md:text-xl font-sans leading-relaxed"
        >
          M87 Intelligence bridges state-level autonomous systems engineering and sovereign AI research with structured coding, physical computing, and robotics curricula tailored for premium private schools in Akwa Ibom and beyond.
        </motion.p>

        {/* CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center mt-10 w-full sm:w-auto"
        >
          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-orange-energy text-space-black text-xs font-mono font-bold uppercase tracking-wider hover:bg-orange-energy/90 transition-all cursor-pointer shadow-lg shadow-orange-energy/10 flex items-center justify-center gap-2"
          >
            Book a School Pilot <ArrowRight className="w-4 h-4" />
          </button>
          
          <a 
            href="/education/brochure?print=true"
            target="_blank"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 border border-white/10 text-xs font-mono font-bold uppercase tracking-wider hover:border-orange-energy/40 hover:bg-orange-energy/10 hover:text-orange-energy transition-all flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" /> Request Brochure
          </a>
        </motion.div>

      </section>

      {/* Programme Tracks Overview */}
      <section id="tracks" className="py-20 bg-[#111111]/20 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-[10px] font-mono text-orange-energy tracking-widest uppercase">
              {"// METHODOLOGY & TRACKS"}
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-medium text-cosmic-white tracking-tight">
              Curated Educational Pathways
            </h2>
            <p className="text-cosmic-white/50 text-sm md:text-base font-sans">
              Our framework consists of two core tracks tailored to mental development phases, aligning seamlessly with the new Nigerian secondary school digital skills mandate.
            </p>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            
            {/* Track 1: Little Innovators */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 md:p-12 rounded-2xl glass-premium border border-white/5 flex flex-col justify-between relative overflow-hidden group hover:border-orange-energy/20 transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-energy/5 rounded-bl-full pointer-events-none" />
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-energy/10 border border-orange-energy/20 text-orange-energy text-xs font-mono">
                  [TRACK 01]
                </div>
                <h3 className="text-2xl md:text-3xl font-display font-bold text-cosmic-white">
                  Little Innovators
                </h3>
                <p className="text-xs font-mono text-cosmic-white/40 uppercase tracking-wider">
                  Nursery 1 – Primary 2 • Ages 4 – 7
                </p>
                <p className="text-sm md:text-base text-cosmic-white/60 leading-relaxed font-sans">
                  A playful, tactile introduction to logical reasoning. We utilize visual programming and interactive tangible mechanics to lay the foundation for algorithmic thinking without cognitive fatigue.
                </p>
                <ul className="space-y-3 font-sans text-sm text-cosmic-white/70">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-orange-energy flex-shrink-0" />
                    Tangible drag-and-drop block coding
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-orange-energy flex-shrink-0" />
                    Spatial mechanics &amp; structural assembly
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-orange-energy flex-shrink-0" />
                    Introductory micro-circuit boards
                  </li>
                </ul>
              </div>
              <div className="pt-8 border-t border-white/5 mt-8 flex justify-between items-center">
                <span className="text-[10px] font-mono text-cosmic-white/40">FORMAT: Clubs / In-curriculum</span>
                <span className="text-orange-energy text-xs font-mono uppercase tracking-wider font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                  View Syllabus <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>

            {/* Track 2: Future Makers */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 md:p-12 rounded-2xl glass-premium border border-white/5 flex flex-col justify-between relative overflow-hidden group hover:border-electric-blue/20 transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-electric-blue/5 rounded-bl-full pointer-events-none" />
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric-blue/10 border border-electric-blue/20 text-electric-blue text-xs font-mono">
                  [TRACK 02]
                </div>
                <h3 className="text-2xl md:text-3xl font-display font-bold text-cosmic-white">
                  Future Makers
                </h3>
                <p className="text-xs font-mono text-cosmic-white/40 uppercase tracking-wider">
                  JSS 1 – SSS 3 • Ages 10 – 18
                </p>
                <p className="text-sm md:text-base text-cosmic-white/60 leading-relaxed font-sans">
                  Rigorous preparation in text-based coding and systems engineering. Students construct and program custom robots, interface with active sensor suites, and deploy basic machine learning algorithms.
                </p>
                <ul className="space-y-3 font-sans text-sm text-cosmic-white/70">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-electric-blue flex-shrink-0" />
                    Functional Python &amp; Embedded C++ Coding
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-electric-blue flex-shrink-0" />
                    Microcontrollers, Sensors, &amp; Smart Circuits
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-electric-blue flex-shrink-0" />
                    Autonomous Navigation &amp; Applied AI models
                  </li>
                </ul>
              </div>
              <div className="pt-8 border-t border-white/5 mt-8 flex justify-between items-center">
                <span className="text-[10px] font-mono text-cosmic-white/40">FORMAT: Clubs / Bootcamps / Core Integration</span>
                <span className="text-electric-blue text-xs font-mono uppercase tracking-wider font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                  View Syllabus <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>

          </div>

          {/* Delivery formats text block */}
          <div className="p-6 rounded-xl border border-white/5 bg-[#111111]/30 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex gap-4 items-start">
              <div className="p-3 rounded-lg bg-orange-energy/10 text-orange-energy border border-white/5 shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-cosmic-white font-display">Nigerian Educational Curriculum Compliance</h4>
                <p className="text-xs text-cosmic-white/50 font-sans mt-1">Our modules fully comply with and extend the latest directives of the Federal Ministry of Education focusing on AI, coding, robotics, and cyber-security modules.</p>
              </div>
            </div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="text-xs font-mono font-bold uppercase text-orange-energy hover:text-orange-energy/80 shrink-0 flex items-center gap-1 border-b border-orange-energy pb-0.5 tracking-wider"
            >
              Request Syllabus Alignment Outline <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </section>

      {/* What Schools Get Section */}
      <section className="py-24 max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-energy/10 border border-orange-energy/20 text-orange-energy text-xs font-mono tracking-wider uppercase">
              [WHAT WE DELIVER]
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-medium text-cosmic-white tracking-tight">
              A Complete Turnkey Solution
            </h2>
          </div>
          <p className="text-cosmic-white/50 max-w-md font-sans text-sm md:text-base">
            We provide everything needed to launch and sustain a premium robotics programme. No complex sourcing, no unmaintained labs.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="p-6 rounded-2xl glass-premium border border-white/5 hover:border-white/10 transition-colors">
            <div className="p-3 bg-white/[0.03] border border-white/5 rounded-xl text-orange-energy inline-block mb-6">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold font-display text-cosmic-white">Structured Term Curriculum</h3>
            <p className="text-xs text-cosmic-white/60 font-sans mt-3 leading-relaxed">
              Step-by-step lecture guides, slides, code repositories, and homework frameworks updated terminal to match accelerating global standards.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-2xl glass-premium border border-white/5 hover:border-white/10 transition-colors">
            <div className="p-3 bg-white/[0.03] border border-white/5 rounded-xl text-orange-energy inline-block mb-6">
              <Boxes className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold font-display text-cosmic-white">Hands-On STEM Hardware Kits</h3>
            <p className="text-xs text-cosmic-white/60 font-sans mt-3 leading-relaxed">
              Curated hardware kits including custom-cut chassis, electronics boards, microcontrollers, and wiring configurations for school student pairings.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-2xl glass-premium border border-white/5 hover:border-white/10 transition-colors">
            <div className="p-3 bg-white/[0.03] border border-white/5 rounded-xl text-orange-energy inline-block mb-6">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold font-display text-cosmic-white">Facilitator Orientation &amp; Support</h3>
            <p className="text-xs text-cosmic-white/60 font-sans mt-3 leading-relaxed">
              We recruit or train your designated ICT teachers, certifying them through our proprietary AI and engineering pedagogical methodology.
            </p>
          </div>

          {/* Card 4 */}
          <div className="p-6 rounded-2xl glass-premium border border-white/5 hover:border-white/10 transition-colors">
            <div className="p-3 bg-white/[0.03] border border-white/5 rounded-xl text-orange-energy inline-block mb-6">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold font-display text-cosmic-white">Showcases &amp; Certificates</h3>
            <p className="text-xs text-cosmic-white/60 font-sans mt-3 leading-relaxed">
              Organize annual school exhibitions and design-hackathons. Students receive authenticated credentials detailing completed projects and code milestones.
            </p>
          </div>

          {/* Card 5 */}
          <div className="p-6 rounded-2xl glass-premium border border-white/5 hover:border-white/10 transition-colors">
            <div className="p-3 bg-white/[0.03] border border-white/5 rounded-xl text-orange-energy inline-block mb-6">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold font-display text-cosmic-white">Administrative Progress Reports</h3>
            <p className="text-xs text-cosmic-white/60 font-sans mt-3 leading-relaxed">
              Granular digital dashboards outlining student participation metrics, skill levels, kit integrity status, and academic grades for school proprietors.
            </p>
          </div>

          {/* Card 6 */}
          <div className="p-6 rounded-2xl glass-premium border border-white/5 hover:border-white/10 transition-colors flex flex-col justify-center items-center text-center border-dashed border-orange-energy/20">
            <p className="text-xs text-orange-energy font-mono uppercase tracking-widest font-bold">READY TO COMMENCE?</p>
            <h4 className="text-base font-display font-medium text-cosmic-white mt-2 max-w-[200px]">Launch a pilot program this term</h4>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="mt-6 px-6 py-2.5 rounded-full bg-orange-energy text-space-black text-xs font-mono font-bold uppercase tracking-wider hover:bg-orange-energy/90 transition-all cursor-pointer shadow-md"
            >
              Request a Pilot
            </button>
          </div>

        </div>

      </section>

      {/* Curriculum Snapshot Cards */}
      <section className="py-20 bg-[#111111]/30 border-y border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-[10px] font-mono text-orange-energy tracking-widest uppercase">
              {"// SYLLABUS TIMELINE"}
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-medium text-cosmic-white tracking-tight">
              Progressive Levels Snapshot
            </h2>
            <p className="text-cosmic-white/50 text-sm font-sans">
              Three levels designed to move students from computing fundamentals to advanced engineering and embedded systems.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {CURRICULUM_LEVELS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="p-8 rounded-2xl glass-premium border border-white/5 flex flex-col justify-between h-[420px]">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono text-orange-energy font-bold uppercase tracking-wider">
                        {item.level}
                      </span>
                      <span className="text-[10px] font-mono text-cosmic-white/40">
                        {item.age}
                      </span>
                    </div>

                    <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl inline-block text-cosmic-white">
                      <Icon className="w-5 h-5" />
                    </div>

                    <h3 className="text-lg font-bold font-display text-cosmic-white leading-snug">{item.title}</h3>
                    
                    <ul className="space-y-2 mt-4">
                      {item.skills.map((skill, sIdx) => (
                        <li key={sIdx} className="text-xs text-cosmic-white/70 font-sans flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-orange-energy shrink-0 mt-0.5" />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-white/5 pt-4 mt-6">
                    <p className="text-[10px] font-mono text-cosmic-white/40 uppercase">Tools &amp; Tech</p>
                    <p className="text-xs text-orange-energy font-mono font-bold mt-1">{item.tech}</p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-[10px] font-mono text-orange-energy tracking-widest uppercase">
            {"// CRITICAL BENEFITS"}
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-medium text-cosmic-white tracking-tight">
            Designed for Multi-Stakeholders
          </h2>
          <p className="text-cosmic-white/50 text-sm font-sans">
            A sustainable education framework must address the specific requirements of schools, students, and parents.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex justify-center border-b border-white/5 max-w-md mx-auto mb-12">
          {(['schools', 'students', 'parents'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 pb-4 text-xs font-mono font-bold uppercase tracking-wider transition-colors border-b-2 text-center cursor-pointer ${
                activeTab === tab 
                  ? 'border-orange-energy text-orange-energy' 
                  : 'border-transparent text-cosmic-white/40 hover:text-cosmic-white/70'
              }`}
            >
              For {tab}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BENEFITS[activeTab].map((benefit, idx) => (
            <motion.div
              key={activeTab + '-' + idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-2xl glass-premium border border-white/5 hover:border-orange-energy/20 transition-all duration-300"
            >
              <div className="text-orange-energy font-mono text-xs font-bold mb-4">{"// BENEFIT 0"}{idx + 1}</div>
              <h3 className="text-lg font-bold font-display text-cosmic-white">{benefit.title}</h3>
              <p className="text-xs text-cosmic-white/60 font-sans mt-3 leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>

      </section>

      {/* Trust & Social Proof */}
      <section className="py-20 bg-[#111111]/10 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          
          <span className="text-[10px] font-mono text-cosmic-white/30 tracking-widest uppercase">
            TRUSTED CREDENTIALS &amp; PILOT INTEGRATIONS
          </span>

          {/* Logos Row */}
          <div className="flex flex-wrap justify-center items-center gap-12 mt-8 opacity-45 grayscale select-none mb-12">
            <div className="font-display font-bold text-sm tracking-wider text-cosmic-white font-mono">{"// AKWA IBOM PRIVATE SCHOOLS COALITION"}</div>
            <div className="font-display font-bold text-sm tracking-wider text-cosmic-white font-mono">{"// SOUTH-SOUTH DIGITAL INITIATIVE"}</div>
            <div className="font-display font-bold text-sm tracking-wider text-cosmic-white font-mono">{"// M87 SOVEREIGN LABS PARTNERS"}</div>
          </div>

          <div className="max-w-3xl mx-auto p-8 rounded-2xl border border-white/5 bg-[#111111]/40 text-left md:text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-orange-energy/30 to-transparent" />
            <h3 className="text-sm font-mono text-orange-energy font-bold uppercase tracking-wider mb-2">
              Sovereign Enterprise Tech Foundation
            </h3>
            <p className="text-xs md:text-sm text-cosmic-white/70 font-sans leading-relaxed">
              Unlike generic STEM providers, our educational tracks are designed and supported by M87&apos;s senior software architects—the same team engineering smart city networks, flood prediction telemetry grids, and military-grade autonomous edge systems across West Africa.
            </p>
          </div>

        </div>
      </section>

      {/* Lead Capture Form Section */}
      <section id="contact-form" className="py-24 max-w-3xl mx-auto px-6 relative z-10 border-t border-white/5">
        
        <div className="text-center mb-12 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-energy/10 border border-orange-energy/20 text-orange-energy text-xs font-mono tracking-wider uppercase">
            [INQUIRY PORTAL]
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-medium text-cosmic-white tracking-tight">
            Partner With Us
          </h2>
          <p className="text-cosmic-white/50 text-sm font-sans">
            Complete the form below to request a physical curriculum demonstration, program prospectus, or to book a free school pilot.
          </p>
        </div>

        <form onSubmit={handleFormSubmit} className="p-8 md:p-10 rounded-3xl glass-premium border border-white/10 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* School Name */}
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-cosmic-white/60 uppercase tracking-wider block">School Name *</label>
              <div className="relative">
                <Building className="absolute left-4 top-3.5 w-4 h-4 text-cosmic-white/30" />
                <input
                  type="text"
                  name="schoolName"
                  value={formData.schoolName}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g. Uyo Premium Academy"
                  className="w-full bg-white/[0.02] border border-white/5 rounded-xl py-3 pl-11 pr-4 text-xs font-sans placeholder:text-cosmic-white/20 focus:outline-none focus:border-orange-energy/50 transition-colors"
                />
              </div>
            </div>

            {/* Contact Person */}
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-cosmic-white/60 uppercase tracking-wider block">Contact Name *</label>
              <div className="relative">
                <User className="absolute left-4 top-3.5 w-4 h-4 text-cosmic-white/30" />
                <input
                  type="text"
                  name="contactName"
                  value={formData.contactName}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g. Dr. Effiong Bassey"
                  className="w-full bg-white/[0.02] border border-white/5 rounded-xl py-3 pl-11 pr-4 text-xs font-sans placeholder:text-cosmic-white/20 focus:outline-none focus:border-orange-energy/50 transition-colors"
                />
              </div>
            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Role / Designation */}
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-cosmic-white/60 uppercase tracking-wider block">Your Role / Designation *</label>
              <div className="relative">
                <input
                  type="text"
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g. School Proprietor, Head Teacher"
                  className="w-full bg-white/[0.02] border border-white/5 rounded-xl py-3 px-4 text-xs font-sans placeholder:text-cosmic-white/20 focus:outline-none focus:border-orange-energy/50 transition-colors"
                />
              </div>
            </div>

            {/* WhatsApp Phone */}
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-cosmic-white/60 uppercase tracking-wider block">WhatsApp / Phone *</label>
              <div className="relative">
                <Phone className="absolute left-4 top-3.5 w-4 h-4 text-cosmic-white/30" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g. +234 803 123 4567"
                  className="w-full bg-white/[0.02] border border-white/5 rounded-xl py-3 pl-11 pr-4 text-xs font-sans placeholder:text-cosmic-white/20 focus:outline-none focus:border-orange-energy/50 transition-colors"
                />
              </div>
            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Email Address */}
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-cosmic-white/60 uppercase tracking-wider block">Email Address *</label>
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 w-4 h-4 text-cosmic-white/30" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g. contact@school.com"
                  className="w-full bg-white/[0.02] border border-white/5 rounded-xl py-3 pl-11 pr-4 text-xs font-sans placeholder:text-cosmic-white/20 focus:outline-none focus:border-orange-energy/50 transition-colors"
                />
              </div>
            </div>

            {/* Estimated Students Count */}
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-cosmic-white/60 uppercase tracking-wider block">Estimated Interested Students</label>
              <div className="relative">
                <Users className="absolute left-4 top-3.5 w-4 h-4 text-cosmic-white/30" />
                <input
                  type="number"
                  name="studentsCount"
                  value={formData.studentsCount}
                  onChange={handleInputChange}
                  placeholder="e.g. 150"
                  className="w-full bg-white/[0.02] border border-white/5 rounded-xl py-3 pl-11 pr-4 text-xs font-sans placeholder:text-cosmic-white/20 focus:outline-none focus:border-orange-energy/50 transition-colors"
                />
              </div>
            </div>

          </div>

          {/* Program Select */}
          <div className="space-y-2">
            <label className="text-[10px] font-mono text-cosmic-white/60 uppercase tracking-wider block">Preferred Track</label>
            <select
              name="program"
              value={formData.program}
              onChange={handleInputChange}
              className="w-full bg-space-black border border-white/5 rounded-xl py-3 px-4 text-xs font-sans text-cosmic-white focus:outline-none focus:border-orange-energy/50 transition-colors"
            >
              <option value="Primary">Little Innovators (Nursery/Primary)</option>
              <option value="Secondary">Future Makers (Secondary)</option>
              <option value="Both">Both Tracks (Whole School Integration)</option>
            </select>
          </div>

          {/* Message text area */}
          <div className="space-y-2">
            <label className="text-[10px] font-mono text-cosmic-white/60 uppercase tracking-wider block">Additional Message / Inquiries</label>
            <textarea
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Detail any special requests, timing, or constraints..."
              className="w-full bg-white/[0.02] border border-white/5 rounded-xl py-3 px-4 text-xs font-sans placeholder:text-cosmic-white/20 focus:outline-none focus:border-orange-energy/50 transition-colors"
            />
          </div>

          {/* Submission button */}
          <div className="pt-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
            <button
              type="submit"
              disabled={formSubmitted}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-orange-energy text-space-black text-xs font-mono font-bold uppercase tracking-wider hover:bg-orange-energy/90 transition-all cursor-pointer shadow-md shadow-orange-energy/20 flex items-center justify-center gap-2"
            >
              {formSubmitted ? 'Submitting Signal...' : 'Transmit Partner Request'} <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleWhatsAppRedirect}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#25D366]/10 border border-[#25D366]/20 text-[#25D366] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#25D366]/20 transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" /> Message via WhatsApp
            </button>
          </div>

          {/* Feedback messages */}
          <AnimatePresence>
            {formSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-xs font-mono text-center"
              >
                Signal locked. Our program operations team will contact you shortly via email and WhatsApp.
              </motion.div>
            )}
          </AnimatePresence>

        </form>

      </section>

      {/* Pilot Booking Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-space-black/80 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-xl bg-graphite border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl relative"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-white/5 text-cosmic-white/40 hover:text-cosmic-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <span className="text-[10px] font-mono text-orange-energy tracking-widest uppercase">
                  {"// FREE SCHOOL PILOT PROGRAMME"}
                </span>
                <h3 className="text-xl md:text-2xl font-display font-medium text-cosmic-white mt-1">
                  Book a Pilot Session
                </h3>
                <p className="text-xs text-cosmic-white/50 font-sans mt-2">
                  We offer a complimentary 2-hour physical computing and coding workshop for up to 30 students in selected private schools in Uyo, Eket, and Ikot Ekpene.
                </p>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                
                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-cosmic-white/40 uppercase tracking-wider block">School Name *</label>
                  <input
                    type="text"
                    name="schoolName"
                    value={formData.schoolName}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g. Uyo Premium Academy"
                    className="w-full bg-white/[0.02] border border-white/5 rounded-xl py-2.5 px-4 text-xs font-sans focus:outline-none focus:border-orange-energy/50 text-cosmic-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-cosmic-white/40 uppercase tracking-wider block">Contact Name *</label>
                    <input
                      type="text"
                      name="contactName"
                      value={formData.contactName}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-white/[0.02] border border-white/5 rounded-xl py-2.5 px-4 text-xs font-sans focus:outline-none focus:border-orange-energy/50 text-cosmic-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-cosmic-white/40 uppercase tracking-wider block">WhatsApp Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g. +234 80..."
                      className="w-full bg-white/[0.02] border border-white/5 rounded-xl py-2.5 px-4 text-xs font-sans focus:outline-none focus:border-orange-energy/50 text-cosmic-white"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-cosmic-white/40 uppercase tracking-wider block">Select Program Track</label>
                  <select
                    name="program"
                    value={formData.program}
                    onChange={handleInputChange}
                    className="w-full bg-space-black border border-white/5 rounded-xl py-2.5 px-4 text-xs font-sans text-cosmic-white focus:outline-none focus:border-orange-energy/50"
                  >
                    <option value="Primary">Little Innovators (Primary)</option>
                    <option value="Secondary">Future Makers (Secondary)</option>
                    <option value="Both">Both (Full Demo Session)</option>
                  </select>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 rounded-full bg-orange-energy text-space-black text-xs font-mono font-bold uppercase tracking-wider hover:bg-orange-energy/90 transition-all cursor-pointer shadow-md"
                  >
                    {formSubmitted ? 'Scheduling Demo...' : 'Book Workshop'}
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppRedirect}
                    className="px-6 py-3 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-bold uppercase tracking-wider hover:bg-emerald-500/20 transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4.5 h-4.5" /> WhatsApp
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />

      {/* Floating Chatbots */}
      <M87Chatbot />
      <FloatingWhatsApp />

    </div>
  );
}
