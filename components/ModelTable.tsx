
import React, { useState } from 'react';
import { ModelData, ModelOrigin } from '../types';
import { ChevronUp, ChevronDown, Info, Globe, Search } from 'lucide-react';

interface ModelTableProps {
  data: ModelData[];
  onSelectModel: (model: ModelData) => void;
}

const ModelTable: React.FC<ModelTableProps> = ({ data, onSelectModel }) => {
  const [sortField, setSortField] = useState<keyof ModelData>('releaseDate');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [filter, setFilter] = useState('');
  const [originFilter, setOriginFilter] = useState<'All' | ModelOrigin>('All');

  const handleSort = (field: keyof ModelData) => {
    if (field === sortField) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const filteredData = data
    .filter(m => {
      const matchesSearch = m.name.toLowerCase().includes(filter.toLowerCase()) || 
                          m.family.toLowerCase().includes(filter.toLowerCase());
      const matchesOrigin = originFilter === 'All' || m.origin === originFilter;
      return matchesSearch && matchesOrigin;
    })
    .sort((a, b) => {
      const valA = a[sortField];
      const valB = b[sortField];
      if (typeof valA === 'string' && typeof valB === 'string') {
        return sortOrder === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
      }
      if (typeof valA === 'number' && typeof valB === 'number') {
        return sortOrder === 'asc' ? (valA || 0) - (valB || 0) : (valB || 0) - (valA || 0);
      }
      return 0;
    });

  const SortIcon = ({ field }: { field: keyof ModelData }) => {
    if (sortField !== field) return null;
    return sortOrder === 'asc' ? <ChevronUp size={14} className="ml-1" /> : <ChevronDown size={14} className="ml-1" />;
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-semibold text-indigo-400">Global Model Registry</h2>
          <div className="flex bg-slate-800 p-1 rounded-lg">
            {(['All', 'Western', 'Chinese'] as const).map((opt) => (
              <button
                key={opt}
                onClick={() => setOriginFilter(opt)}
                className={`px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${
                  originFilter === opt ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
        
        <div className="relative w-full lg:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
          <input
            type="text"
            placeholder="Search models, labs, tech..."
            className="bg-slate-800/50 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full transition-all"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="bg-slate-800/50 text-slate-400 border-b border-slate-700">
              {['name', 'family', 'origin', 'releaseDate', 'parametersB', 'contextWindow', 'accessType'].map((field) => (
                <th 
                  key={field}
                  className="p-4 font-medium cursor-pointer hover:text-white transition-colors select-none"
                  onClick={() => handleSort(field as keyof ModelData)}
                >
                  <div className="flex items-center">
                    {field === 'parametersB' ? 'Params (B)' : 
                     field === 'contextWindow' ? 'Context' : 
                     field === 'releaseDate' ? 'Date' :
                     field.charAt(0).toUpperCase() + field.slice(1)}
                    <SortIcon field={field as keyof ModelData} />
                  </div>
                </th>
              ))}
              <th className="p-4 font-medium">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map((model) => (
              <tr 
                key={model.id} 
                className="hover:bg-slate-800/30 transition-colors group cursor-pointer"
                onClick={() => onSelectModel(model)}
              >
                <td className="p-4">
                  <div className="flex flex-col">
                    <span className="font-bold text-white group-hover:text-indigo-300 transition-colors">{model.name}</span>
                    <span className="text-[10px] text-slate-500 uppercase font-mono">{model.id}</span>
                  </div>
                </td>
                <td className="p-4 text-slate-300">{model.family}</td>
                <td className="p-4">
                  <div className="flex items-center gap-1.5">
                    <div className={`w-1.5 h-1.5 rounded-full ${model.origin === 'Chinese' ? 'bg-red-500' : 'bg-blue-500'}`} />
                    <span className="text-xs text-slate-400">{model.origin}</span>
                  </div>
                </td>
                <td className="p-4 text-slate-400 font-mono text-xs">{model.releaseDate}</td>
                <td className="p-4 text-slate-300">
                  {model.parametersB === null ? <span className="text-slate-600 italic text-xs">Proprietary</span> : `${model.parametersB}B`}
                </td>
                <td className="p-4 text-slate-300">
                  {model.contextWindow >= 1000000 ? `${model.contextWindow / 1000000}M` : model.contextWindow.toLocaleString()}
                </td>
                <td className="p-4">
                  <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider ${
                    model.accessType === 'Proprietary' ? 'bg-amber-900/40 text-amber-500 border border-amber-500/20' : 'bg-emerald-900/40 text-emerald-400 border border-emerald-500/20'
                  }`}>
                    {model.accessType}
                  </span>
                </td>
                <td className="p-4">
                   <button className="text-slate-500 group-hover:text-indigo-400 transition-colors p-1 rounded-md hover:bg-slate-700">
                      <Info size={16} />
                   </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ModelTable;
