import React from 'react';
import { History, ExternalLink, AlertTriangle, CheckCircle2, ShieldAlert, Trash2 } from 'lucide-react';
import { HistoryItem, RiskLevel } from '../types';

interface HistoryLogProps {
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onDelete: (id: string) => void;
  onLinkClick: (item: HistoryItem) => void;
}

const HistoryLog: React.FC<HistoryLogProps> = ({ history, onSelect, onDelete, onLinkClick }) => {
  if (history.length === 0) return null;

  const getIcon = (level: RiskLevel) => {
    switch (level) {
      case RiskLevel.HIGH: return <ShieldAlert className="w-4 h-4 text-red-400" />;
      case RiskLevel.MEDIUM: return <AlertTriangle className="w-4 h-4 text-amber-400" />;
      case RiskLevel.LOW: return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
    }
  };

  const getScoreColor = (level: RiskLevel) => {
    switch (level) {
      case RiskLevel.HIGH: return 'text-red-400';
      case RiskLevel.MEDIUM: return 'text-amber-400';
      case RiskLevel.LOW: return 'text-emerald-400';
    }
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-xl overflow-hidden backdrop-blur-sm shadow-xl">
      <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900">
        <h3 className="text-slate-200 font-semibold flex items-center gap-2">
          <History className="w-5 h-5 text-slate-400" />
          Audit History
        </h3>
        <span className="text-xs text-slate-500 font-mono">{history.length} RECORDS</span>
      </div>
      <div className="divide-y divide-slate-800/50 max-h-80 overflow-y-auto custom-scrollbar">
        {history.map((item) => (
          <div 
            key={item.id} 
            className="px-6 py-4 hover:bg-slate-800/50 transition-colors flex items-center justify-between group"
          >
            <div className="flex items-center gap-4 min-w-0 flex-1 cursor-pointer" onClick={() => onSelect(item)}>
              <div className={`p-2 rounded-lg bg-slate-950 border border-slate-800 ${getScoreColor(item.level)}`}>
                <div className="text-xs font-bold text-center leading-none">{item.score}</div>
              </div>
              <div className="min-w-0">
                <p className="text-sm text-slate-300 font-medium truncate max-w-md" title={item.target}>
                  {item.target}
                </p>
                <div className="flex items-center gap-2 mt-1">
                   {getIcon(item.level)}
                   <span className={`text-xs ${getScoreColor(item.level)}`}>{item.level} Risk</span>
                   <span className="text-xs text-slate-600">•</span>
                   <span className="text-xs text-slate-500">
                     {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                   </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onLinkClick(item);
                }}
                className={`p-2 text-slate-500 hover:text-cyan-400 transition-colors rounded-lg hover:bg-slate-700/50 ${!item.target.startsWith('http') ? 'hidden' : ''}`}
                title="Visit Site"
              >
                <ExternalLink className="w-4 h-4" />
              </button>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(item.id);
                }}
                className="p-2 text-slate-500 hover:text-red-400 transition-colors rounded-lg hover:bg-red-500/10"
                title="Delete Record"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryLog;
