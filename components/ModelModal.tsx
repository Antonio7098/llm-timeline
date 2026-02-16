
import React from 'react';
import { ModelData } from '../types';
import { X, Calendar, Database, Maximize, Lock, Zap, AlertCircle, Globe } from 'lucide-react';

interface ModelModalProps {
  model: ModelData | null;
  allModels: ModelData[];
  onClose: () => void;
}

const ModelModal: React.FC<ModelModalProps> = ({ model, allModels, onClose }) => {
  if (!model) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-all duration-300">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl relative">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors bg-slate-800/50 p-2 rounded-full hover:bg-slate-700"
        >
          <X size={20} />
        </button>

        <div className="p-8 md:p-12">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="flex-1 space-y-8">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-indigo-400 font-bold tracking-[0.2em] text-[10px] uppercase">{model.family}</span>
                  <div className="h-px w-8 bg-slate-700" />
                  <div className="flex items-center gap-1.5">
                    <div className={`w-2 h-2 rounded-full ${model.origin === 'Chinese' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]' : 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]'}`} />
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">{model.origin}</span>
                  </div>
                </div>
                <h2 className="text-4xl font-black text-white leading-none">{model.name}</h2>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-slate-800/20 p-5 rounded-xl border border-slate-800/50">
                  <div className="flex items-center gap-2 text-slate-500 mb-2">
                    <Calendar size={14} />
                    <span className="text-[10px] uppercase font-bold tracking-widest">Released</span>
                  </div>
                  <div className="text-xl font-bold text-white font-mono">{model.releaseDate}</div>
                </div>
                <div className="bg-slate-800/20 p-5 rounded-xl border border-slate-800/50">
                  <div className="flex items-center gap-2 text-slate-500 mb-2">
                    <Database size={14} />
                    <span className="text-[10px] uppercase font-bold tracking-widest">Parameters</span>
                  </div>
                  <div className="text-xl font-bold text-white flex items-center gap-2">
                    {model.parametersB ? `${model.parametersB}B` : <span className="text-slate-500 font-normal italic text-sm">Proprietary</span>}
                    {model.isEstimated && <AlertCircle size={14} className="text-amber-500" title="Industry estimate" />}
                  </div>
                </div>
                <div className="bg-slate-800/20 p-5 rounded-xl border border-slate-800/50">
                  <div className="flex items-center gap-2 text-slate-500 mb-2">
                    <Maximize size={14} />
                    <span className="text-[10px] uppercase font-bold tracking-widest">Context</span>
                  </div>
                  <div className="text-xl font-bold text-white">
                    {model.contextWindow >= 1000000 ? `${model.contextWindow / 1000000}M Tokens` : `${model.contextWindow.toLocaleString()} Tokens`}
                  </div>
                </div>
                <div className="bg-slate-800/20 p-5 rounded-xl border border-slate-800/50">
                  <div className="flex items-center gap-2 text-slate-500 mb-2">
                    <Lock size={14} />
                    <span className="text-[10px] uppercase font-bold tracking-widest">Licensing</span>
                  </div>
                  <div className={`text-xl font-bold ${model.accessType === 'Proprietary' ? 'text-amber-400' : 'text-emerald-400'}`}>
                    {model.accessType}
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-indigo-500/10 to-transparent border-l-4 border-indigo-500 p-6 rounded-r-xl">
                <div className="flex items-center gap-2 text-indigo-400 mb-2">
                  <Zap size={16} />
                  <span className="font-bold uppercase text-[10px] tracking-[0.2em]">Key Breakthrough</span>
                </div>
                <p className="text-white text-lg font-medium leading-tight">{model.usp}</p>
              </div>

              <div className="space-y-2">
                <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Historical Context</h4>
                <p className="text-slate-400 text-sm leading-relaxed font-medium italic">
                  "{model.description}"
                </p>
              </div>
            </div>

            <div className="md:w-72 flex flex-col gap-6">
              <div className="bg-slate-800/30 p-6 rounded-2xl border border-slate-800">
                <h3 className="text-[10px] font-bold text-slate-500 uppercase mb-4 tracking-widest text-center">Benchmark Rank</h3>
                <div className="flex flex-col items-center gap-1 mb-4">
                   <span className="text-6xl font-black text-white">{model.performanceScore}</span>
                   <span className="text-[9px] text-indigo-500 font-bold uppercase tracking-tighter">Normalized Capability Score</span>
                </div>
                <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden mb-4">
                   <div className="h-full bg-gradient-to-r from-indigo-600 to-indigo-400" style={{ width: `${model.performanceScore}%` }}></div>
                </div>
                <p className="text-[9px] text-slate-500 text-center uppercase tracking-widest leading-relaxed">
                  Relative performance across coding, logic, and creative benchmarks.
                </p>
              </div>

              <div className="bg-slate-800/30 p-6 rounded-2xl border border-slate-800 flex flex-col items-center">
                 <Globe size={32} className="text-slate-700 mb-4" />
                 <h4 className="text-[10px] font-bold text-slate-500 uppercase mb-2 tracking-widest">Regional Influence</h4>
                 <div className="text-center">
                    <p className="text-xs text-slate-300 font-medium leading-relaxed">
                      {model.origin === 'Chinese' 
                        ? 'Part of the vibrant Chinese ecosystem prioritizing reasoning density and cost-efficiency.' 
                        : 'Developed within the Western frontier labs focused on massive scale and multimodal integration.'}
                    </p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelModal;
