import React from 'react';
import { SectionId } from '../types';
import { Award, TrendingUp, Users } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id={SectionId.ABOUT} className="py-24 bg-navy-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div>
            <h2 className="text-sm font-bold tracking-widest text-slate-500 uppercase mb-3">Our Firm</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
              Strategic clarity in a <br/>complex culinary landscape.
            </h3>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Founded in London in 2010, Stratford & Co. has established itself as the premier advisor to the UK's leading food enterprises. From artisanal startups scaling for national distribution to heritage brands undergoing digital transformation, we provide the rigorous analysis and operational expertise needed to thrive.
            </p>
            <p className="text-slate-400 mb-8 leading-relaxed">
              We don't just advise; we work shoulder-to-shoulder with your teams to implement enduring change. Our consultants bring decades of experience from top-tier management consulting and hands-on food industry operations.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-navy-800">
              <div>
                <div className="text-3xl font-serif font-bold text-white mb-1">£500M+</div>
                <div className="text-sm text-slate-500 uppercase tracking-wider">Client Revenue Generated</div>
              </div>
              <div>
                <div className="text-3xl font-serif font-bold text-white mb-1">150+</div>
                <div className="text-sm text-slate-500 uppercase tracking-wider">Projects Delivered</div>
              </div>
              <div>
                <div className="text-3xl font-serif font-bold text-white mb-1">14</div>
                <div className="text-sm text-slate-500 uppercase tracking-wider">Years of Excellence</div>
              </div>
            </div>
          </div>

          {/* Abstract Visual / Image */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-navy-800 to-navy-700 rounded-lg opacity-30 transform rotate-3"></div>
            <img 
              src="https://picsum.photos/800/1000?grayscale" 
              alt="Consultants working" 
              className="relative rounded-lg shadow-2xl filter brightness-75 contrast-125"
            />
            
            <div className="absolute bottom-8 left-8 bg-navy-900/90 backdrop-blur p-6 rounded border border-navy-700 max-w-xs">
              <div className="flex items-start mb-4">
                <Award className="h-6 w-6 text-slate-300 mr-3 flex-shrink-0" />
                <p className="text-sm text-slate-300 italic">"Stratford & Co. didn't just analyze our supply chain; they revolutionized it."</p>
              </div>
              <p className="text-xs font-bold text-slate-500 uppercase text-right">— CEO, FreshRetail UK</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;