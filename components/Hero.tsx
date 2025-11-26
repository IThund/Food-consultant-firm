import React from 'react';
import { SectionId } from '../types';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToContact = () => {
    document.getElementById(SectionId.CONTACT)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id={SectionId.HOME} className="relative h-screen flex items-center justify-center overflow-hidden bg-navy-950">
      {/* Abstract Background Elements */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-navy-800 to-transparent transform skew-x-12"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-2/3 bg-gradient-to-t from-navy-900 to-transparent rounded-full blur-3xl"></div>
      </div>
      
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0 bg-[url('https://picsum.photos/1920/1080?grayscale')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-slate-600 bg-navy-900/50 backdrop-blur-sm">
          <span className="text-xs font-semibold tracking-widest uppercase text-slate-300">
            London • Manchester • Edinburgh
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
          Redefining the <br />
          <span className="text-slate-400">Future of Food</span>
        </h1>
        
        <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-400 font-light leading-relaxed">
          Stratford & Co. partners with ambitious leaders in the food & beverage sector 
          to unlock growth, optimize operations, and navigate the complexities of the UK market.
        </p>
        
        <div className="mt-10 flex justify-center gap-6">
          <button 
            onClick={scrollToContact}
            className="group relative px-8 py-3 bg-slate-100 text-navy-950 text-sm font-bold tracking-widest uppercase overflow-hidden hover:bg-white transition-all duration-300"
          >
            <span className="relative z-10 flex items-center">
              Partner With Us
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </button>
          
          <button 
            onClick={() => document.getElementById(SectionId.CASE_STUDIES)?.scrollIntoView({behavior: 'smooth'})}
            className="px-8 py-3 border border-slate-600 text-slate-300 text-sm font-bold tracking-widest uppercase hover:border-slate-400 hover:text-white transition-colors"
          >
            View Insights
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;