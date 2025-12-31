
import React from 'react';
import { ISOStandard } from '../types';

interface ISOCardProps {
  standard: ISOStandard;
  onClick: (standard: ISOStandard) => void;
}

const ISOCard: React.FC<ISOCardProps> = ({ standard, onClick }) => {
  const getImportanceStyles = (importance: string) => {
    switch (importance) {
      case 'Critical': return 'text-rose-400 border-rose-500/30 bg-rose-500/10';
      case 'High': return 'text-amber-400 border-amber-500/30 bg-amber-500/10';
      case 'Foundational': return 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10';
      default: return 'text-slate-400 border-slate-500/30 bg-slate-500/10';
    }
  };

  return (
    <div 
      onClick={() => onClick(standard)}
      className="group relative glass-panel rounded-lg p-5 border border-slate-800 transition-all duration-300 cursor-pointer neon-border overflow-hidden"
    >
      {/* Accent corner */}
      <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden pointer-events-none">
        <div className="absolute top-[-25px] right-[-25px] w-12 h-12 bg-cyan-500/20 rotate-45"></div>
      </div>

      <div className="flex justify-between items-start mb-4">
        <span className="mono text-xs font-bold text-cyan-400 tracking-tighter">
          [ ISO/IEC {standard.number} ]
        </span>
        <span className={`text-[9px] uppercase tracking-widest font-bold px-2 py-0.5 rounded border ${getImportanceStyles(standard.importance)}`}>
          {standard.importance}
        </span>
      </div>

      <h3 className="text-lg font-bold text-slate-100 mb-2 group-hover:text-cyan-400 transition-colors leading-tight">
        {standard.title}
      </h3>
      
      <p className="text-sm text-slate-400 mb-6 line-clamp-2 h-10 italic">
        {standard.shortDescription}
      </p>

      <div className="flex items-center justify-between mt-auto">
        <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest bg-slate-800/50 px-2 py-1 rounded">
          {standard.category}
        </span>
        <div className="w-8 h-[1px] bg-slate-800 group-hover:w-16 transition-all duration-500 bg-cyan-500/50"></div>
      </div>
    </div>
  );
};

export default ISOCard;
