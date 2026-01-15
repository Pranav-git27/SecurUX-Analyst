import React from 'react';
import { 
  AlertTriangle, CheckCircle2, ShieldAlert, ChevronDown, 
  Lock, Key, Terminal, FileWarning, Eye, MousePointerClick, 
  Palette, Smartphone, Layout, Sparkles, Zap, ShieldCheck,
  Search, Server, Globe
} from 'lucide-react';
import { IssueItem } from '../types';

interface ResultSectionProps {
  title: string;
  items: IssueItem[];
  type: 'security' | 'uiux' | 'improvement';
}

const ResultSection: React.FC<ResultSectionProps> = ({ title, items, type }) => {
  if (!items || items.length === 0) return null;

  const getSectionIcon = () => {
    switch (type) {
      case 'security': return <ShieldAlert className="w-5 h-5 text-red-400" />;
      case 'uiux': return <AlertTriangle className="w-5 h-5 text-amber-400" />;
      case 'improvement': return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
    }
  };

  const getDynamicIcon = (text: string) => {
    const t = text.toLowerCase();
    switch (type) {
      case 'security':
        if (t.includes('ssl') || t.includes('https') || t.includes('cert') || t.includes('protocol')) return <Lock className="w-5 h-5" />;
        if (t.includes('password') || t.includes('credential') || t.includes('login') || t.includes('auth')) return <Key className="w-5 h-5" />;
        if (t.includes('xss') || t.includes('code') || t.includes('injection') || t.includes('sql')) return <Terminal className="w-5 h-5" />;
        if (t.includes('phish') || t.includes('malware') || t.includes('suspic')) return <FileWarning className="w-5 h-5" />;
        if (t.includes('server') || t.includes('database')) return <Server className="w-5 h-5" />;
        return <ShieldAlert className="w-5 h-5" />;
      case 'uiux':
        if (t.includes('button') || t.includes('cta') || t.includes('click') || t.includes('link')) return <MousePointerClick className="w-5 h-5" />;
        if (t.includes('color') || t.includes('contrast') || t.includes('font') || t.includes('read')) return <Palette className="w-5 h-5" />;
        if (t.includes('mobile') || t.includes('responsive') || t.includes('screen')) return <Smartphone className="w-5 h-5" />;
        if (t.includes('nav') || t.includes('menu') || t.includes('layout')) return <Layout className="w-5 h-5" />;
        return <Eye className="w-5 h-5" />;
      case 'improvement':
        if (t.includes('perform') || t.includes('speed') || t.includes('fast') || t.includes('load')) return <Zap className="w-5 h-5" />;
        if (t.includes('secure') || t.includes('protect') || t.includes('safe')) return <ShieldCheck className="w-5 h-5" />;
        if (t.includes('access') || t.includes('aria')) return <Globe className="w-5 h-5" />;
        return <Sparkles className="w-5 h-5" />;
    }
  };

  const getTheme = () => {
    switch (type) {
      case 'security': return {
        header: 'text-red-100 bg-red-950/40 border-red-800/50',
        card: 'bg-gradient-to-br from-red-950/20 to-slate-900/50 hover:from-red-900/30 hover:to-slate-900/80 border-red-900/30 hover:border-red-500/50',
        iconBox: 'bg-red-500/10 text-red-400 group-hover:bg-red-500/20 group-hover:text-red-300 shadow-[0_0_15px_-3px_rgba(239,68,68,0.2)]',
        accent: 'bg-red-500'
      };
      case 'uiux': return {
        header: 'text-amber-100 bg-amber-950/40 border-amber-800/50',
        card: 'bg-gradient-to-br from-amber-950/20 to-slate-900/50 hover:from-amber-900/30 hover:to-slate-900/80 border-amber-900/30 hover:border-amber-500/50',
        iconBox: 'bg-amber-500/10 text-amber-400 group-hover:bg-amber-500/20 group-hover:text-amber-300 shadow-[0_0_15px_-3px_rgba(245,158,11,0.2)]',
        accent: 'bg-amber-500'
      };
      case 'improvement': return {
        header: 'text-emerald-100 bg-emerald-950/40 border-emerald-800/50',
        card: 'bg-gradient-to-br from-emerald-950/20 to-slate-900/50 hover:from-emerald-900/30 hover:to-slate-900/80 border-emerald-900/30 hover:border-emerald-500/50',
        iconBox: 'bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20 group-hover:text-emerald-300 shadow-[0_0_15px_-3px_rgba(16,185,129,0.2)]',
        accent: 'bg-emerald-500'
      };
    }
  };

  const theme = getTheme();

  return (
    <div className={`rounded-2xl border overflow-hidden mb-8 ${theme.header} shadow-xl backdrop-blur-sm`}>
      <div className="px-6 py-5 flex items-center justify-between border-b border-inherit bg-slate-900/40">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${theme.iconBox} bg-opacity-20`}>
            {getSectionIcon()}
          </div>
          <h4 className="font-bold text-base uppercase tracking-wider">{title}</h4>
        </div>
        <span className="text-xs font-mono opacity-60 border border-inherit px-2 py-1 rounded bg-black/20">
          {items.length} FINDINGS
        </span>
      </div>
      
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 bg-black/20">
        {items.map((item, idx) => (
          <div 
            key={idx} 
            className={`group relative overflow-hidden rounded-xl border transition-all duration-300 ease-out ${theme.card}`}
          >
            {/* Graphical Accent Bar */}
            <div className={`absolute top-0 left-0 w-1 h-full ${theme.accent} opacity-40 group-hover:opacity-100 transition-opacity duration-300`} />
            
            <div className="p-5 h-full flex flex-col">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex items-start gap-3">
                  <div className={`mt-0.5 p-2 rounded-lg transition-all duration-300 ${theme.iconBox}`}>
                    {getDynamicIcon(item.title)}
                  </div>
                  <div>
                    <h5 className="text-slate-200 font-bold text-sm leading-snug group-hover:text-white transition-colors">
                      {item.title}
                    </h5>
                  </div>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transform group-hover:rotate-180 transition-transform duration-300" />
              </div>
              
              <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out">
                <div className="overflow-hidden">
                  <p className="text-slate-400 text-xs leading-relaxed pl-[3.25rem] border-l-2 border-slate-700/50 ml-1">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResultSection;
