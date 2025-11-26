import React from 'react';
import { SectionId, CaseStudyData } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const CaseStudies: React.FC = () => {
  const chartData = [
    { name: 'Q1 2023', revenue: 1.2 },
    { name: 'Q2 2023', revenue: 1.5 },
    { name: 'Q3 2023', revenue: 2.1 },
    { name: 'Q4 2023', revenue: 2.8 },
    { name: 'Q1 2024', revenue: 3.4 },
    { name: 'Q2 2024', revenue: 4.2 },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-navy-900 border border-slate-700 p-3 shadow-xl rounded-sm">
          <p className="text-slate-300 text-xs uppercase tracking-wide mb-1">{label}</p>
          <p className="text-white font-bold">£{payload[0].value}M Revenue</p>
        </div>
      );
    }
    return null;
  };

  return (
    <section id={SectionId.CASE_STUDIES} className="py-24 bg-navy-950 border-t border-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold tracking-widest text-slate-500 uppercase mb-3">Case Study</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
              Turnaround Strategy for <br/>National QSR Chain
            </h3>
            <p className="text-slate-400">
              How Stratford & Co. helped a legacy fast-casual brand revitalize its supply chain and modernize its customer experience, resulting in a 350% revenue growth over 18 months.
            </p>
          </div>
          <div className="mt-6 md:mt-0">
             <button className="px-6 py-3 border border-slate-700 text-slate-300 text-xs font-bold tracking-widest uppercase hover:bg-slate-800 transition-colors">
               View All Case Studies
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart Section */}
          <div className="lg:col-span-2 bg-navy-900 p-8 border border-navy-800 rounded-sm">
            <h4 className="text-slate-200 font-bold mb-6 flex items-center">
              <span className="w-2 h-2 bg-slate-400 rounded-full mr-3"></span>
              Revenue Trajectory (Post-Consultation)
            </h4>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="#64748b" 
                    tick={{fill: '#64748b', fontSize: 12}}
                    tickLine={false}
                    axisLine={false}
                    dy={10}
                  />
                  <YAxis 
                    stroke="#64748b" 
                    tick={{fill: '#64748b', fontSize: 12}}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `£${value}M`}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{stroke: '#334155', strokeWidth: 1}} />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#e2e8f0" 
                    strokeWidth={3}
                    dot={{fill: '#0f172a', stroke: '#e2e8f0', strokeWidth: 2, r: 4}}
                    activeDot={{r: 6, fill: '#fff'}}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Key Metrics / Sidebar */}
          <div className="bg-navy-900 p-8 border border-navy-800 rounded-sm flex flex-col justify-center space-y-8">
            <div>
              <div className="text-4xl font-serif font-bold text-white mb-1">22%</div>
              <div className="text-sm text-slate-500 uppercase tracking-widest">Cost Reduction</div>
              <p className="mt-2 text-slate-400 text-sm">Achieved through strategic vendor consolidation and waste reduction protocols.</p>
            </div>
            <div className="w-full h-px bg-navy-800"></div>
            <div>
              <div className="text-4xl font-serif font-bold text-white mb-1">3.5x</div>
              <div className="text-sm text-slate-500 uppercase tracking-widest">ROI (Year 1)</div>
              <p className="mt-2 text-slate-400 text-sm">Client recouped consultation fees within 4 months of implementation.</p>
            </div>
            <div className="w-full h-px bg-navy-800"></div>
            <div>
              <div className="text-4xl font-serif font-bold text-white mb-1">New</div>
              <div className="text-sm text-slate-500 uppercase tracking-widest">Digital Channel</div>
              <p className="mt-2 text-slate-400 text-sm">Launched proprietary app contributing to 15% of total sales volume.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;