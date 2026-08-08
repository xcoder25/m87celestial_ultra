'use client';

import { useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  ShieldCheck, 
  Cpu, 
  Award, 
  BookOpen, 
  Mail, 
  Phone, 
  MapPin, 
  CheckSquare, 
  Printer 
} from 'lucide-react';

function BrochureContent() {
  const searchParams = useSearchParams();

  useEffect(() => {
    // Automatically open print dialog if print=true parameter is set
    if (searchParams.get('print') === 'true') {
      const timer = setTimeout(() => {
        window.print();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-100 p-6 md:p-12 font-sans select-none flex flex-col items-center">
      
      {/* Printable Actions (Hidden during print) */}
      <div className="no-print w-full max-w-4xl bg-neutral-800 border border-neutral-700 rounded-2xl p-4 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="text-sm font-bold text-orange-500 font-mono tracking-wider">OFFICIAL PROGRAMME PROSPECTUS</h4>
          <p className="text-xs text-neutral-400 mt-1">This page is formatted for standard A4 / Letter paper. Press Print below to save as PDF or print on physical paper.</p>
        </div>
        <button
          onClick={handlePrint}
          className="px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-black text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-orange-500/15"
        >
          <Printer className="w-4 h-4" /> Print / Save as PDF
        </button>
      </div>

      {/* Main Brochure Sheet Container */}
      <div className="w-full max-w-[210mm] min-h-[297mm] bg-white text-neutral-900 p-8 md:p-14 shadow-2xl border border-neutral-200 flex flex-col justify-between print:border-none print:shadow-none print:p-0 print:m-0 print:w-full print:bg-white print:text-black">
        
        {/* Top Branding Section */}
        <div>
          <div className="flex justify-between items-start border-b-2 border-neutral-800 pb-6 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center border border-neutral-200">
                <span className="text-white font-black text-sm tracking-widest font-mono">M87</span>
              </div>
              <div>
                <h1 className="text-lg font-black tracking-widest uppercase leading-none">M87 INTELLIGENCE</h1>
                <p className="text-[9px] font-mono tracking-[0.2em] text-neutral-500 uppercase mt-1">Sovereign Artificial Intelligence &amp; Robotics</p>
              </div>
            </div>
            <div className="text-right">
              <span className="inline-block px-2 py-1 bg-neutral-100 border border-neutral-300 text-neutral-700 font-mono text-[9px] font-bold tracking-wider uppercase rounded">
                PROGRAMME PROSPECTUS
              </span>
              <p className="text-[9px] font-mono text-neutral-400 mt-1.5">REVISION: 2026.08.08</p>
            </div>
          </div>

          {/* Title Hero */}
          <div className="space-y-3 mb-10">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900 font-serif">
              AI &amp; Robotics Education Programme
            </h2>
            <p className="text-xs font-mono text-neutral-500 uppercase tracking-widest border-l-2 border-orange-500 pl-3">
              Structured Digital Skills, Coding &amp; Robotics for Private Primary &amp; Secondary Schools
            </p>
            <p className="text-sm text-neutral-700 font-serif leading-relaxed pt-2">
              M87 Intelligence bridges state-level autonomous engineering and sovereign AI research with structured coding, electronics, and robotics curriculums. Designed specifically for premium private schools looking to lead the South-South region in digital literacy compliance and futuristic skills.
            </p>
          </div>

          {/* Curriculum Tracks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            
            {/* Track 1 */}
            <div className="border border-neutral-300 rounded-xl p-6 bg-neutral-50/50">
              <span className="text-[10px] font-mono text-orange-600 font-bold uppercase tracking-wider block mb-1">
                TRACK 01 // FOR PRIMARY
              </span>
              <h3 className="text-lg font-bold text-neutral-900">
                Little Innovators (Ages 4–9)
              </h3>
              <p className="text-xs text-neutral-500 font-mono mt-0.5">Nursery 1 – Primary 5</p>
              <p className="text-xs text-neutral-600 mt-3 leading-relaxed">
                Tactile introductions to spatial logic, visual programming, and mechanical assembly. Prepares young minds for advanced computing.
              </p>
              <ul className="text-xs text-neutral-700 space-y-2 mt-4 font-mono">
                <li className="flex items-center gap-2">
                  <CheckSquare className="w-3.5 h-3.5 text-neutral-600 shrink-0" />
                  Visual Block Programming (Scratch Jr)
                </li>
                <li className="flex items-center gap-2">
                  <CheckSquare className="w-3.5 h-3.5 text-neutral-600 shrink-0" />
                  Spatial Logic &amp; Structural Assembly
                </li>
                <li className="flex items-center gap-2">
                  <CheckSquare className="w-3.5 h-3.5 text-neutral-600 shrink-0" />
                  Basic Electrical Conductivity
                </li>
              </ul>
            </div>

            {/* Track 2 */}
            <div className="border border-neutral-300 rounded-xl p-6 bg-neutral-50/50">
              <span className="text-[10px] font-mono text-orange-600 font-bold uppercase tracking-wider block mb-1">
                TRACK 02 // FOR SECONDARY
              </span>
              <h3 className="text-lg font-bold text-neutral-900">
                Future Makers (Ages 10–18)
              </h3>
              <p className="text-xs text-neutral-500 font-mono mt-0.5">JSS 1 – SSS 3</p>
              <p className="text-xs text-neutral-600 mt-3 leading-relaxed">
                Applied C++/Python coding, sensor networking, smart circuits, and hands-on microcontrollers. Complies with the new secondary syllabus.
              </p>
              <ul className="text-xs text-neutral-700 space-y-2 mt-4 font-mono">
                <li className="flex items-center gap-2">
                  <CheckSquare className="w-3.5 h-3.5 text-neutral-600 shrink-0" />
                  Embedded Coding (C++ / Python)
                </li>
                <li className="flex items-center gap-2">
                  <CheckSquare className="w-3.5 h-3.5 text-neutral-600 shrink-0" />
                  Microcontrollers &amp; Smart Circuits
                </li>
                <li className="flex items-center gap-2">
                  <CheckSquare className="w-3.5 h-3.5 text-neutral-600 shrink-0" />
                  Autonomous AI Navigation &amp; Vision
                </li>
              </ul>
            </div>

          </div>

          {/* Turnkey Deliverables Section */}
          <div className="border-t border-neutral-200 pt-8 mb-8">
            <h3 className="text-xs font-mono text-neutral-500 uppercase tracking-widest mb-6">
              THE TURNKEY PACKAGE FOR SCHOOL PARTNERS
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              
              <div className="flex gap-3">
                <BookOpen className="w-5 h-5 text-neutral-700 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-neutral-900 uppercase font-mono">1. Term-by-Term Syllabus</h4>
                  <p className="text-xs text-neutral-600 mt-1 leading-relaxed">Structured guides, lecture presentations, templates, and coding challenges updated continuously.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Cpu className="w-5 h-5 text-neutral-700 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-neutral-900 uppercase font-mono">2. Robotics &amp; STEM Kits</h4>
                  <p className="text-xs text-neutral-600 mt-1 leading-relaxed">Functional hardware chassis, microcontrollers, motors, cables, breadboards, and multi-sensor sets.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <ShieldCheck className="w-5 h-5 text-neutral-700 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-neutral-900 uppercase font-mono">3. Facilitator Training</h4>
                  <p className="text-xs text-neutral-600 mt-1 leading-relaxed">Rigorous onboarding and certification for your ICT staff or certified facilitators deployed by M87.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Award className="w-5 h-5 text-neutral-700 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-neutral-900 uppercase font-mono">4. Progress Dashboards</h4>
                  <p className="text-xs text-neutral-600 mt-1 leading-relaxed">Detailed administrative feedback outlining code proficiency, model construction grades, and kit status.</p>
                </div>
              </div>

            </div>

          </div>

          {/* Program Schedule & Formats */}
          <div className="border-t border-neutral-200 pt-8 mb-8">
            <h3 className="text-xs font-mono text-neutral-500 uppercase tracking-widest mb-4">
              DELIVERY FORMATS &amp; INTEGRATION OPTIONS
            </h3>
            <p className="text-xs text-neutral-700 leading-relaxed font-serif">
              Our schools programme is highly adaptable and can be configured as: <br />
              • <strong>After-School Clubs:</strong> Meets 1-2 times weekly for hands-on labs and project building. <br />
              • <strong>Integrated Curriculum:</strong> Woven directly into weekly ICT/Computer Science periods. <br />
              • <strong>Holiday Bootcamps:</strong> Intense 1-2 week innovation camps focused on competition projects.
            </p>
          </div>

        </div>

        {/* Footer Contact Info */}
        <div className="border-t-2 border-neutral-800 pt-6 mt-auto">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-neutral-500 font-mono text-[9px]">
            <div>
              <p className="font-bold text-neutral-800 uppercase tracking-wider mb-1">M87 INTELLIGENCE PARTNERSHIP NETWORK</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-neutral-400" /> VI, Lagos &bull; Uyo Node, Akwa Ibom</span>
                <span className="flex items-center gap-1"><Mail className="w-3 h-3 text-neutral-400" /> m87celestial@gmail.com</span>
                <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-neutral-400" /> +234 706 653 8818</span>
              </div>
            </div>
            <div className="text-left sm:text-right shrink-0">
              <p className="font-bold text-neutral-800 uppercase tracking-wider">BOOK A PHYSICAL SCHOOL DEMONSTRATION</p>
              <p className="text-[8px] text-neutral-400 mt-0.5">Contact program team at m87intelligence.com/education</p>
            </div>
          </div>

        </div>

      </div>

      {/* CSS Styling to handle printing cleanly */}
      <style jsx global>{`
        @media print {
          .no-print {
            display: none !important;
          }
          body {
            background-color: white !important;
            color: black !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          html {
            background-color: white !important;
          }
        }
      `}</style>

    </div>
  );
}

export default function BrochurePrintPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-neutral-900 text-neutral-400 flex items-center justify-center font-mono text-xs">Loading Prospectus Node...</div>}>
      <BrochureContent />
    </Suspense>
  );
}
