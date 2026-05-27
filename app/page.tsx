import React from 'react';
import Image from 'next/image';
import ContactForm from '@/components/ContactForm';
import { ArrowUpRight } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex-1 flex flex-col justify-between items-center w-full px-4 sm:px-6 py-12 sm:py-16 md:py-20 relative overflow-hidden">
      
      <div className="absolute top-[-10%] left-[-10%] w-[30rem] sm:w-[50rem] h-[30rem] sm:h-[50rem] rounded-full bg-orange-600/10 blur-[80px] sm:blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[30rem] sm:w-[50rem] h-[30rem] sm:h-[50rem] rounded-full bg-amber-500/5 blur-[80px] sm:blur-[120px] pointer-events-none" />
      
      <div className="w-full max-w-4xl mx-auto flex flex-col justify-center items-center flex-1 z-10">
        
        <header className="text-center mb-10 sm:mb-12 animate-slide-in">
          
          <div className="relative w-28 h-28 mx-auto mb-6 group">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-orange-500 to-amber-500 blur-md opacity-70 group-hover:opacity-100 transition-opacity duration-500 animate-pulse" />
            
            <div className="absolute inset-0 rounded-3xl border border-white/10 overflow-hidden shadow-[0_10px_30px_rgba(255,82,29,0.4)] transition-transform duration-500 group-hover:scale-105 bg-[#FF521D]">
              <Image 
                src="/logo.jpg"
                alt="She Can! Foundation Logo"
                fill
                priority
                className="object-cover transition-transform duration-500 group-hover:scale-102"
              />
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping" />
            Internship Task
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
            She Can Foundation
            <span className="block mt-1 bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400 bg-clip-text text-transparent">
              Internship Task
            </span>
          </h1>
          
          <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
            Submit your details using the responsive contact form below to complete your application.
          </p>
        </header>

        <section className="w-full">
          <ContactForm />
        </section>

      </div>

      <footer className="w-full max-w-4xl mx-auto mt-12 sm:mt-16 text-center z-10 border-t border-white/5 pt-6 animate-slide-in">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} She Can Foundation Internship Task. All Rights Reserved.
          </p>
          <a
            href="https://www.shecanfoundation.org"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-orange-400 transition-colors duration-300 font-semibold group"
          >
            <span>Visit She Can Foundation</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </footer>

    </main>
  );
}
