
import React, { useMemo } from 'react';
import { ModelData } from '../types';

interface CorrelationHeatmapProps {
  currentModel: ModelData;
  allModels: ModelData[];
}

const CorrelationHeatmap: React.FC<CorrelationHeatmapProps> = ({ currentModel, allModels }) => {
  const metrics = [
    { label: 'Date', key: 'year' },
    { label: 'Params', key: 'params' },
    { label: 'Context', key: 'context' },
    { label: 'Perf', key: 'perf' }
  ];

  // Prepare numeric data for all models
  const numericData = useMemo(() => {
    return allModels.map(m => ({
      year: new Date(m.releaseDate).getTime(),
      params: m.parametersB || 0,
      context: m.contextWindow,
      perf: m.performanceScore
    }));
  }, [allModels]);

  // Pearson Correlation Coefficient calculation
  const getCorrelation = (keyA: string, keyB: string) => {
    // For Parameters, only use models that have data
    const filtered = (keyA === 'params' || keyB === 'params') 
      ? numericData.filter(d => d.params > 0)
      : numericData;

    const n = filtered.length;
    if (n < 2) return 0;

    const sumA = filtered.reduce((acc, d) => acc + (d as any)[keyA], 0);
    const sumB = filtered.reduce((acc, d) => acc + (d as any)[keyB], 0);
    const sumA2 = filtered.reduce((acc, d) => acc + Math.pow((d as any)[keyA], 2), 0);
    const sumB2 = filtered.reduce((acc, d) => acc + Math.pow((d as any)[keyB], 2), 0);
    const sumAB = filtered.reduce((acc, d) => acc + (d as any)[keyA] * (d as any)[keyB], 0);

    const numerator = (n * sumAB) - (sumA * sumB);
    const denominator = Math.sqrt((n * sumA2 - Math.pow(sumA, 2)) * (n * sumB2 - Math.pow(sumB, 2)));

    if (denominator === 0) return 0;
    return numerator / denominator;
  };

  const matrix = useMemo(() => {
    return metrics.map(row => metrics.map(col => getCorrelation(row.key, col.key)));
  }, [numericData]);

  const getColorClass = (val: number) => {
    const abs = Math.abs(val);
    if (abs > 0.8) return 'bg-indigo-600 text-white';
    if (abs > 0.5) return 'bg-indigo-900/60 text-indigo-200';
    if (abs > 0.2) return 'bg-slate-700 text-slate-400';
    return 'bg-slate-800 text-slate-500';
  };

  return (
    <div className="mt-2">
      <div className="grid grid-cols-5 gap-1 mb-1 text-[8px] uppercase font-bold text-slate-500 text-center">
        <div></div>
        {metrics.map(m => <div key={m.label}>{m.label}</div>)}
      </div>
      <div className="space-y-1">
        {metrics.map((m, rowIdx) => (
          <div key={m.label} className="grid grid-cols-5 gap-1 items-center">
            <div className="text-[8px] uppercase font-bold text-slate-500 text-right pr-1 truncate">{m.label}</div>
            {matrix[rowIdx].map((val, colIdx) => (
              <div 
                key={`${rowIdx}-${colIdx}`}
                className={`h-8 flex items-center justify-center text-[9px] font-mono font-bold rounded-sm transition-transform hover:scale-105 cursor-help ${getColorClass(val)}`}
                title={`Pearson Coefficient for ${metrics[rowIdx].label} vs ${metrics[colIdx].label}: ${val.toFixed(3)}`}
              >
                {val.toFixed(2)}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-4 p-2 bg-slate-900/60 rounded border border-slate-700/50">
        <p className="text-[9px] text-slate-400 italic leading-tight">
          Industry-wide feature correlation (Pearson). 
          <br/>1.0 = Perfect positive relationship.
        </p>
      </div>
    </div>
  );
};

export default CorrelationHeatmap;
