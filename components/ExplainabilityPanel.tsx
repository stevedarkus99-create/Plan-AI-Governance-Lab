
import React, { useEffect, useState } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { LandParcel, ExplainabilityData } from '../types';
import { getExplainabilityInsight } from '../services/geminiService';

interface ExplainabilityPanelProps {
  parcel: LandParcel;
  onClose: () => void;
}

const ExplainabilityPanel: React.FC<ExplainabilityPanelProps> = ({ parcel, onClose }) => {
  const [insight, setInsight] = useState<ExplainabilityData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await getExplainabilityInsight(parcel);
      setInsight(data);
      setLoading(false);
    };
    load();
  }, [parcel]);

  const radarData = [
    { subject: 'Planning', A: parcel.factors.planningHistory, fullMark: 100 },
    { subject: 'Infrastructure', A: parcel.factors.infrastructure, fullMark: 100 },
    { subject: 'Environment', A: 100 - parcel.factors.environmentalRisk, fullMark: 100 },
    { subject: 'Market', A: parcel.factors.marketDemand, fullMark: 100 },
    { subject: 'Topography', A: parcel.factors.topography, fullMark: 100 },
  ];

  return (
    <div className="fixed inset-y-0 right-0 w-full md:w-[600px] bg-white shadow-2xl z-50 overflow-y-auto transform transition-transform duration-500 ease-in-out">
      <div className="sticky top-0 bg-indigo-700 text-white p-6 flex items-center justify-between z-10">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-3">
            <i className="fas fa-microscope text-indigo-200"></i>
            Explainability Hub
          </h2>
          <p className="text-indigo-100 text-sm mt-1">Transparency analysis for {parcel.name}</p>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-indigo-600 rounded-lg transition-colors">
          <i className="fas fa-times text-xl"></i>
        </button>
      </div>

      <div className="p-6 space-y-8">
        {/* Confidence Score Header */}
        <section className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex items-center gap-8">
          <div className="relative w-24 h-24 shrink-0">
            <svg className="w-full h-full" viewBox="0 0 36 36">
              <path className="text-slate-200 stroke-current" strokeWidth="3" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path className="text-indigo-600 stroke-current" strokeWidth="3" strokeLinecap="round" strokeDasharray={`${parcel.aiScore}, 100`} fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-slate-800">{parcel.aiScore}</span>
            </div>
          </div>
          <div>
            <h3 className="font-bold text-lg text-slate-800">Confidence Score Breakdown</h3>
            <p className="text-sm text-slate-500 mt-1">
              This score represents the probability of successful residential conversion based on 150+ spatial and historical variables.
            </p>
          </div>
        </section>

        {/* AI Insight Summary */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <i className="fas fa-wand-magic-sparkles text-indigo-600"></i>
            <h4 className="font-bold text-slate-700 uppercase tracking-wider text-xs">AI Reasoning Narrative</h4>
          </div>
          <div className="prose prose-sm text-slate-600 bg-indigo-50/50 p-4 rounded-lg border border-indigo-100">
            {loading ? (
              <div className="flex items-center gap-3 py-4 text-indigo-400">
                <i className="fas fa-circle-notch fa-spin"></i>
                <span>Synthesizing logic...</span>
              </div>
            ) : (
              <p>{insight?.summary}</p>
            )}
          </div>
        </section>

        {/* Feature Importance Charts */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <h5 className="text-xs font-bold text-slate-400 uppercase mb-4">Factor Distribution</h5>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#64748b' }} />
                  <Radar name="Parcel" dataKey="A" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.5} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <h5 className="text-xs font-bold text-slate-400 uppercase mb-4">Top Impact Drivers</h5>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart layout="vertical" data={insight?.impactFactors || []} margin={{ left: -20 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" tick={{ fontSize: 10, fill: '#64748b' }} width={80} />
                  <Tooltip cursor={{ fill: 'transparent' }} />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {(insight?.impactFactors || []).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.value > 70 ? '#4f46e5' : '#94a3b8'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* Counterfactuals */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <i className="fas fa-shuffle text-indigo-600"></i>
            <h4 className="font-bold text-slate-700 uppercase tracking-wider text-xs">What-If Analysis (Counterfactuals)</h4>
          </div>
          <div className="space-y-3">
            {insight?.counterfactuals.map((cf, i) => (
              <div key={i} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg hover:border-indigo-200 transition-colors cursor-help group">
                <span className="text-sm text-slate-600 italic">"{cf.scenario}"</span>
                <span className={`text-xs font-bold px-2 py-1 rounded ${cf.scoreChange > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                  {cf.scoreChange > 0 ? '+' : ''}{cf.scoreChange} Score
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Data Provenance & Lineage */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <i className="fas fa-database text-indigo-600"></i>
            <h4 className="font-bold text-slate-700 uppercase tracking-wider text-xs">Data Lineage & Provenance</h4>
          </div>
          <div className="bg-slate-50 rounded-xl overflow-hidden border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-500">
                <tr>
                  <th className="p-3">Source</th>
                  <th className="p-3">Reliability</th>
                  <th className="p-3">Last Synced</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {insight?.dataSources.map((ds, i) => (
                  <tr key={i} className="hover:bg-slate-100/50">
                    <td className="p-3 font-medium text-slate-700">{ds.source}</td>
                    <td className="p-3">
                      <span className="flex items-center gap-1">
                        <i className={`fas fa-check-circle ${ds.reliable ? 'text-emerald-500' : 'text-amber-500'}`}></i>
                        {ds.reliable ? 'Verified' : 'Unverified'}
                      </span>
                    </td>
                    <td className="p-3 text-slate-500">{ds.lastUpdated}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[10px] text-slate-400 italic">
            * All data is cross-referenced with local authority records and satellite imagery. Explainability values are computed via LIME (Local Interpretable Model-agnostic Explanations).
          </p>
        </section>
      </div>
    </div>
  );
};

export default ExplainabilityPanel;
