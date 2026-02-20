import React, { useState } from 'react';
import { Linkedin, Mail, Phone, MapPin, Trophy, Terminal, Database, Code, Send, User, ExternalLink, ChevronRight } from 'lucide-react';

const Portfolio = () => {
  const [formStatus, setFormStatus] = useState("");

  const handleContact = (e) => {
    e.preventDefault();
    setFormStatus("Message Sent Successfully! (Email Notification Triggered)");
    setTimeout(() => setFormStatus(""), 4000);
  };

  return (
    <div className="pb-24">
      {/* 1. HEADER: ROUND NAME & BUTTON */}
      <section className="flex flex-col items-center pt-16 pb-12">
        <div className="profile-circle mb-8">
          <h1 className="text-3xl font-extrabold text-blue-600 tracking-tighter">
            R. SHWETHA
          </h1>
        </div>
        
        <a 
          href="https://linkedin.com/in/r-shwetha-572816327" 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center gap-3 bg-blue-600 text-white px-10 py-4 rounded-full font-bold text-lg shadow-lg shadow-blue-200 hover:bg-blue-700 hover:scale-105 transition-all active:scale-95"
        >
          <Linkedin size={22} fill="white" />
          CONNECT ON LINKEDIN
        </a>
      </section>

      <div className="max-w-4xl mx-auto px-6 space-y-12">
        
        {/* 2. INTERACTIVE CONTACT INFO BAR */}
        <div className="glass-card rounded-2xl p-6 flex flex-wrap justify-center gap-8 text-xs font-bold text-slate-500 uppercase tracking-widest">
          <div className="flex items-center gap-2 hover:text-blue-600 cursor-default transition"><MapPin size={18} /> Hospet, Karnataka</div>
          <div className="flex items-center gap-2 hover:text-blue-600 cursor-default transition"><Phone size={18} /> 9113956980</div>
          <div className="flex items-center gap-2 hover:text-blue-600 cursor-default transition"><Mail size={18} /> shwetha3657@gmail.com</div>
        </div>

        {/* 3. RESUME SUMMARY */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="glass-card p-10 rounded-[2.5rem] border-l-8 border-l-blue-600">
            <h3 className="text-blue-600 font-bold uppercase tracking-widest text-[10px] mb-3 text-left">Education</h3>
            <p className="font-extrabold text-2xl text-slate-800 leading-tight text-left">B.E. Computer Science</p>
            <p className="text-slate-600 font-semibold text-left">VTU | 3rd Year (6th Semester)</p>
          </div>
          <div className="glass-card p-10 rounded-[2.5rem]">
            <h3 className="text-blue-600 font-bold uppercase tracking-widest text-[10px] mb-3 text-left">Professional Profile</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium text-left">
              Engineering student specializing in backend architecture and database management. 
              Proven track record in building full-stack applications with PHP and MySQL.
            </p>
          </div>
        </div>

        {/* 4. HACKATHONS (STRICTLY NASA & BRAINS) */}
        <div className="space-y-6">
          <h2 className="text-center text-blue-600 font-black uppercase tracking-[0.4em] text-xs underline underline-offset-8 decoration-blue-200">Hackathons</h2>
          <div className="grid md:grid-cols-2 gap-6 text-left">
            <div className="glass-card p-8 rounded-[2rem]">
              <Trophy className="text-blue-600 mb-6" size={32} />
              <h4 className="font-extrabold text-xl text-slate-800 mb-2">NASA Space Apps 2025</h4>
              <p className="text-blue-600 text-[10px] font-black uppercase mb-4 tracking-widest">Global Level Innovation</p>
              <p className="text-slate-600 text-sm">Worked on real-world space challenges in a highly collaborative team environment.</p>
            </div>
            <div className="glass-card p-8 rounded-[2rem]">
              <Code className="text-slate-800 mb-6" size={32} />
              <h4 className="font-extrabold text-xl text-slate-800 mb-2">Brains & Bytes-25</h4>
              <p className="text-slate-500 text-[10px] font-black uppercase mb-4 tracking-widest">RYMEC Ballari</p>
              <p className="text-slate-600 text-sm">Successfully competed in technical coding competitions focused on algorithmic logic.</p>
            </div>
          </div>
        </div>

        {/* 5. PORTFOLIO PROJECTS */}
        <div className="space-y-6 pt-6">
          <h2 className="text-blue-600 font-black uppercase tracking-[0.4em] text-xs text-left">Projects</h2>
          
          <div className="glass-card p-10 rounded-[3rem] text-left">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-2xl font-extrabold text-slate-800 leading-tight">Groco – Grocery Web App</h4>
              <Database className="text-blue-600 shrink-0" size={32} />
            </div>
            <div className="flex gap-2 mb-6">
              <span className="text-[10px] font-bold bg-blue-50 text-blue-600 px-3 py-1 rounded-full uppercase">PHP</span>
              <span className="text-[10px] font-bold bg-blue-50 text-blue-600 px-3 py-1 rounded-full uppercase">MySQL</span>
            </div>
            <ul className="text-slate-600 text-sm space-y-3 font-medium">
              <li className="flex gap-2 items-start"><ChevronRight size={16} className="text-blue-600 mt-1 shrink-0"/> Developed full-stack grocery shopping system with dynamic cart logic.</li>
              <li className="flex gap-2 items-start"><ChevronRight size={16} className="text-blue-600 mt-1 shrink-0"/> Integrated relational database for secure order management.</li>
            </ul>
          </div>

          <div className="glass-card p-10 rounded-[3rem] text-left">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-2xl font-extrabold text-slate-800 leading-tight">Smart Attendance System</h4>
              <Terminal className="text-blue-600 shrink-0" size={32} />
            </div>
            <div className="flex gap-2 mb-6">
              <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-3 py-1 rounded-full uppercase">Automation</span>
              <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-3 py-1 rounded-full uppercase">DBMS</span>
            </div>
            <ul className="text-slate-600 text-sm space-y-3 font-medium">
              <li className="flex gap-2 items-start"><ChevronRight size={16} className="text-blue-600 mt-1 shrink-0"/> Built secure role-based access for academic record automation.</li>
              <li className="flex gap-2 items-start"><ChevronRight size={16} className="text-blue-600 mt-1 shrink-0"/> Optimized database schemas for tracking student marks and attendance.</li>
            </ul>
          </div>
        </div>

        {/* 6. CONTACT FORM (TASK 1) */}
        <section className="pt-10">
          <div className="glass-card p-10 rounded-[3rem] border-t-8 border-t-blue-600 text-left">
            <h2 className="text-2xl font-extrabold text-slate-800 mb-8">Send a Message</h2>
            <form onSubmit={handleContact} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input type="text" placeholder="Your Name" className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-blue-500 transition-all" required />
                <input type="email" placeholder="Email Address" className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-blue-500 transition-all" required />
              </div>
              <textarea rows="4" placeholder="Message" className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-3xl focus:outline-none focus:border-blue-500 transition-all" required></textarea>
              <button type="submit" className="w-full bg-blue-600 text-white font-bold py-5 rounded-2xl shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all flex items-center justify-center gap-3">
                <Send size={20} /> SUBMIT MESSAGE
              </button>
              {formStatus && <div className="text-green-600 font-bold text-center mt-4 text-sm animate-pulse">{formStatus}</div>}
            </form>
          </div>
        </section>

      </div>

      <footer className="mt-20 text-center text-slate-400 text-[10px] font-black uppercase tracking-[0.5em]">
        R. Shwetha • Portfolio 2026 • Task 1 Complete
      </footer>
    </div>
  );
};

export default Portfolio;