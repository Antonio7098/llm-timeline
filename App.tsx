
import React, { useState } from 'react';
import { models } from './services/data';
import { ModelData } from './types';
import ModelTable from './components/ModelTable';
import ModelModal from './components/ModelModal';
import GraphsTab from './components/GraphsTab';
import { Activity, BarChart2, Table as TableIcon, Layers } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'table' | 'graphs'>('table');
  const [selectedModel, setSelectedModel] = useState<ModelData | null>(null);

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-xl border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Activity className="text-white" size={20} />
            </div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              GenAI Timeline <span className="text-indigo-500">2017-2025</span>
            </h1>
          </div>
          
          <nav className="flex gap-1 bg-slate-800/50 p-1 rounded-lg">
            <button 
              onClick={() => setActiveTab('table')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                activeTab === 'table' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              <TableIcon size={16} />
              Database
            </button>
            <button 
              onClick={() => setActiveTab('graphs')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                activeTab === 'graphs' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              <BarChart2 size={16} />
              Analytics
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 pt-10">
        {/* Timeline Visualization Snippet */}
        <div className="mb-12 bg-gradient-to-br from-indigo-900/30 to-slate-900 border border-indigo-500/30 rounded-3xl p-10 overflow-hidden relative shadow-2xl">
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
             <Layers size={180} />
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl font-extrabold mb-3 tracking-tight">Historical Evolution <span className="text-indigo-400">of Releases</span></h2>
            <p className="text-slate-400 max-w-2xl mb-12 text-lg">
              Tracing the trajectory from early Transformer blocks to the age of massive context and native multimodality.
            </p>
            
            <div className="relative flex items-center h-20 mb-6">
               <div className="absolute w-full h-1 bg-slate-800 top-1/2 -translate-y-1/2 rounded-full"></div>
               <div className="w-full flex justify-between relative">
                  {[2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025].map(year => (
                    <div key={year} className="flex flex-col items-center">
                       <div className="w-3 h-3 rounded-full bg-slate-700 mb-3 relative z-10 border-4 border-slate-900 shadow-xl"></div>
                       <span className="text-xs font-bold text-slate-500 uppercase tracking-tighter">{year}</span>
                    </div>
                  ))}
               </div>
               
               {/* Key Release Markers */}
               <div className="absolute inset-0 w-full pointer-events-none">
                  <div className="absolute left-[12%] -top-6 flex flex-col items-center">
                    <div className="text-[10px] font-bold bg-indigo-600 text-white px-2 py-0.5 rounded shadow-lg mb-1">BERT</div>
                    <div className="w-0.5 h-12 bg-indigo-500"></div>
                  </div>
                  <div className="absolute left-[37%] -top-6 flex flex-col items-center">
                    <div className="text-[10px] font-bold bg-emerald-600 text-white px-2 py-0.5 rounded shadow-lg mb-1">GPT-3</div>
                    <div className="w-0.5 h-12 bg-emerald-500"></div>
                  </div>
                  <div className="absolute left-[75%] -top-6 flex flex-col items-center">
                    <div className="text-[10px] font-bold bg-amber-600 text-white px-2 py-0.5 rounded shadow-lg mb-1">GPT-4</div>
                    <div className="w-0.5 h-12 bg-amber-500"></div>
                  </div>
                  <div className="absolute left-[94%] -top-6 flex flex-col items-center">
                    <div className="text-[10px] font-bold bg-violet-600 text-white px-2 py-0.5 rounded shadow-lg mb-1">GPT-5</div>
                    <div className="w-0.5 h-12 bg-violet-500"></div>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {activeTab === 'table' ? (
          <ModelTable 
            data={models} 
            onSelectModel={setSelectedModel} 
          />
        ) : (
          <GraphsTab data={models} />
        )}
      </main>

      {/* Footer Meta */}
      <footer className="mt-20 border-t border-slate-800 py-12">
         <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
               <p className="text-slate-400 font-medium mb-1">GenAI Productivity Lab</p>
               <p className="text-slate-600 text-xs">Timeline Research Task: 2017 – 2025 Dataset Analysis</p>
            </div>
            <div className="flex gap-3">
              <span className="text-[10px] font-bold text-indigo-400 border border-indigo-500/30 px-4 py-1.5 rounded-full uppercase tracking-widest">Frontier Research</span>
              <span className="text-[10px] font-bold text-emerald-400 border border-emerald-500/30 px-4 py-1.5 rounded-full uppercase tracking-widest">SOTA Verified</span>
            </div>
         </div>
      </footer>

      {/* Model Detail Modal */}
      <ModelModal 
        model={selectedModel} 
        allModels={models}
        onClose={() => setSelectedModel(null)} 
      />
    </div>
  );
};

export default App;
