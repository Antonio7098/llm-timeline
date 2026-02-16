
import React, { useMemo } from 'react';
import { ModelData } from '../types';
import { 
  ScatterChart, 
  Scatter, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  CartesianGrid,
  Cell,
  LabelList
} from 'recharts';
import CorrelationHeatmap from './CorrelationHeatmap';

interface GraphsTabProps {
  data: ModelData[];
}

const originColors: Record<string, string> = {
  'Western': '#3b82f6', // Blue
  'Chinese': '#ef4444', // Red
};

const GraphsTab: React.FC<GraphsTabProps> = ({ data }) => {
  const processedData = useMemo(() => {
    return data.map(m => {
      const d = new Date(m.releaseDate);
      return {
        ...m,
        year: d.getFullYear() + (d.getMonth() / 12),
        params: m.parametersB || 0,
        context: m.contextWindow,
        perf: m.performanceScore
      };
    });
  }, [data]);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const d = payload[0].payload;
      return (
        <div className="bg-slate-900 border border-slate-700 p-3 rounded shadow-xl text-xs backdrop-blur-md">
          <p className="font-bold text-white mb-1 text-sm">{d.name}</p>
          <div className="flex items-center gap-1.5 mb-2">
            <div className={`w-2 h-2 rounded-full ${d.origin === 'Chinese' ? 'bg-red-500' : 'bg-blue-500'}`} />
            <span className="text-slate-400 uppercase text-[9px] font-bold tracking-widest">{d.origin} / {d.family}</span>
          </div>
          <div className="space-y-0.5 font-mono text-indigo-300">
            <p>Released: {d.releaseDate}</p>
            <p>Scale: {d.parametersB ? `${d.parametersB}B` : 'Proprietary'}</p>
            <p>Context: {d.contextWindow.toLocaleString()}</p>
            <p>Perf Score: {d.performanceScore}</p>
          </div>
        </div>
      );
    }
    return null;
  };

  const ChartWrapper = ({ title, xKey, yKey, xUnit = '', yUnit = '', xDomain, yDomain, xScale = 'linear', yScale = 'linear', filterParams = false }: any) => {
    const chartData = filterParams ? processedData.filter(d => d.params > 0) : processedData;
    
    return (
      <div className="bg-slate-900/40 p-5 rounded-xl border border-slate-800 group hover:border-slate-600 transition-colors">
        <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4 group-hover:text-slate-300">{title}</h4>
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 30, bottom: 20, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis 
                dataKey={xKey} 
                name={xKey} 
                unit={xUnit} 
                stroke="#475569" 
                tick={{fontSize: 10}} 
                type="number" 
                domain={xDomain}
                scale={xScale}
              />
              <YAxis 
                dataKey={yKey} 
                name={yKey} 
                unit={yUnit} 
                stroke="#475569" 
                tick={{fontSize: 10}} 
                type="number" 
                domain={yDomain}
                scale={yScale}
              />
              <Tooltip content={<CustomTooltip />} />
              <Scatter data={chartData}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={originColors[entry.origin]} fillOpacity={0.6} strokeWidth={1} stroke={originColors[entry.origin]} />
                ))}
                <LabelList 
                  dataKey="name" 
                  position="top" 
                  offset={8}
                  style={{ 
                    fontSize: '8px', 
                    fill: '#64748b', 
                    fontWeight: 600,
                    pointerEvents: 'none',
                  }} 
                />
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Correlation Matrix Top Section */}
      <div className="bg-slate-900/40 p-8 rounded-xl border border-slate-800 shadow-lg">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">Global Feature Correlation Matrix</h3>
            <p className="text-xs text-slate-500 italic">Statistical relationship between Release Year, Parameters, Context, and Performance Benchmarks.</p>
          </div>
          <div className="flex gap-6 items-center">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/50 border border-slate-700">
               <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
               <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Western Models</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/50 border border-slate-700">
               <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
               <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Chinese Models</span>
            </div>
          </div>
        </div>
        
        <div className="max-w-2xl mx-auto">
          <CorrelationHeatmap currentModel={data[0]} allModels={data} />
        </div>
      </div>

      <div className="bg-amber-900/10 border border-amber-500/20 p-4 rounded-lg text-xs text-amber-300 flex items-start gap-3">
        <span className="font-bold border border-amber-500/40 px-1 rounded">DATA INTEGRITY</span>
        <span>Graphs involving "Parameters" exclude proprietary models with undisclosed counts (GPT-4, Claude 3, etc.) to prevent skewing industry trends with guesswork.</span>
      </div>
      
      {/* Chart Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWrapper 
          title="Evolution of Model Scale (Timeline vs. Parameters)"
          xKey="year" yKey="params" yUnit="B"
          xDomain={[2017.5, 2026]} yDomain={[0.1, 1500]}
          yScale="log" filterParams={true}
        />
        <ChartWrapper 
          title="Evolution of Memory (Timeline vs. Context Tokens)"
          xKey="year" yKey="context"
          xDomain={[2017.5, 2026]} yDomain={[100, 15000000]}
          yScale="log"
        />
        <ChartWrapper 
          title="Scaling Laws (Parameters vs. Context)"
          xKey="params" yKey="context" xUnit="B"
          xDomain={[0.1, 1500]} yDomain={[100, 15000000]}
          xScale="log" yScale="log" filterParams={true}
        />
        <ChartWrapper 
          title="Density (Parameters vs. Performance Score)"
          xKey="params" yKey="perf" xUnit="B"
          xDomain={[0.1, 1500]} yDomain={[0, 100]}
          xScale="log" filterParams={true}
        />
      </div>
    </div>
  );
};

export default GraphsTab;
