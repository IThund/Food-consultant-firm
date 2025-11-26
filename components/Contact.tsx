import React from 'react';
import { SectionId } from '../types';
import { Mail, MapPin, Phone } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id={SectionId.CONTACT} className="py-24 bg-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-sm font-bold tracking-widest text-slate-500 uppercase mb-3">Get in Touch</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
              Start the conversation.
            </h3>
            <p className="text-slate-400 mb-10 leading-relaxed">
              We work selectively with clients who are committed to transformative growth. Contact us to discuss your strategic objectives and how we might assist.
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="h-6 w-6 text-slate-300 mr-4 mt-1" />
                <div>
                  <h4 className="text-white font-bold">London HQ</h4>
                  <p className="text-slate-400 text-sm mt-1">
                    140 London Wall, Barbican<br/>
                    London EC2Y 5DN<br/>
                    United Kingdom
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Phone className="h-6 w-6 text-slate-300 mr-4 mt-1" />
                <div>
                  <h4 className="text-white font-bold">Telephone</h4>
                  <p className="text-slate-400 text-sm mt-1">+44 (0) 20 7946 0123</p>
                </div>
              </div>

              <div className="flex items-start">
                <Mail className="h-6 w-6 text-slate-300 mr-4 mt-1" />
                <div>
                  <h4 className="text-white font-bold">Email</h4>
                  <p className="text-slate-400 text-sm mt-1">inquiries@stratfordco.uk</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-navy-950 p-8 rounded-sm border border-navy-800">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">First Name</label>
                  <input type="text" id="firstName" className="w-full bg-navy-900 border border-navy-700 text-white px-4 py-3 focus:outline-none focus:border-slate-500 transition-colors rounded-sm" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Last Name</label>
                  <input type="text" id="lastName" className="w-full bg-navy-900 border border-navy-700 text-white px-4 py-3 focus:outline-none focus:border-slate-500 transition-colors rounded-sm" />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Email Address</label>
                <input type="email" id="email" className="w-full bg-navy-900 border border-navy-700 text-white px-4 py-3 focus:outline-none focus:border-slate-500 transition-colors rounded-sm" />
              </div>

              <div>
                <label htmlFor="company" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Company / Organization</label>
                <input type="text" id="company" className="w-full bg-navy-900 border border-navy-700 text-white px-4 py-3 focus:outline-none focus:border-slate-500 transition-colors rounded-sm" />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Message</label>
                <textarea id="message" rows={4} className="w-full bg-navy-900 border border-navy-700 text-white px-4 py-3 focus:outline-none focus:border-slate-500 transition-colors rounded-sm"></textarea>
              </div>

              <button type="submit" className="w-full bg-white text-navy-950 font-bold uppercase tracking-widest py-4 hover:bg-slate-200 transition-colors">
                Submit Inquiry
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;