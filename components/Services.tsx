import React from 'react';
import { SectionId, ServiceItem } from '../types';
import { Activity, BarChart3, Globe, UtensilsCrossed, ShieldCheck, Zap } from 'lucide-react';

const Services: React.FC = () => {
  const services: ServiceItem[] = [
    {
      title: "Operational Excellence",
      description: "Optimizing back-of-house workflows, reducing food waste, and streamlining labour deployment to maximize margin without compromising quality.",
      icon: Activity
    },
    {
      title: "Supply Chain Strategy",
      description: "Resilient sourcing strategies for a post-Brexit landscape. We build sustainable, cost-effective networks connecting local producers with national scale.",
      icon: Globe
    },
    {
      title: "Menu Engineering",
      description: "Data-driven menu design that balances culinary innovation with profitability. We analyze sales mix and plate costs to drive revenue per cover.",
      icon: UtensilsCrossed
    },
    {
      title: "Digital Transformation",
      description: "Implementing cutting-edge POS, inventory management, and CRM systems. We bridge the gap between traditional hospitality and modern tech stacks.",
      icon: Zap
    },
    {
      title: "Market Entry & Growth",
      description: "Feasibility studies and go-to-market strategies for international brands entering the UK or UK brands expanding into retail channels.",
      icon: BarChart3
    },
    {
      title: "Regulatory & Compliance",
      description: "Navigating UK food safety standards, Natasha's Law compliance, and sustainability reporting requirements with confidence.",
      icon: ShieldCheck
    }
  ];

  return (
    <section id={SectionId.SERVICES} className="py-24 bg-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-slate-500 uppercase mb-3">Our Capabilities</h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-white">
            Comprehensive expertise across <br/>the food value chain.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group p-8 bg-navy-950 border border-navy-800 hover:border-slate-600 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="mb-6 inline-block p-3 bg-navy-900 rounded-sm group-hover:bg-slate-800 transition-colors">
                <service.icon className="h-6 w-6 text-slate-300" />
              </div>
              <h4 className="text-xl font-bold text-slate-100 mb-4 font-serif">{service.title}</h4>
              <p className="text-slate-400 leading-relaxed text-sm">
                {service.description}
              </p>
              <div className="mt-6">
                <button className="text-sm font-bold text-slate-500 uppercase tracking-wider group-hover:text-slate-300 transition-colors flex items-center">
                  Learn More <span className="ml-2 text-lg">›</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;