import React from 'react';
import { AlertTriangle, ShieldAlert, X } from 'lucide-react';

interface WarningModalProps {
  url: string;
  onCancel: () => void;
  onProceed: () => void;
}

const WarningModal: React.FC<WarningModalProps> = ({ url, onCancel, onProceed }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
        onClick={onCancel}
      />
      
      {/* Modal Content */}
      <div className="relative bg-slate-900 border border-red-500/50 rounded-2xl shadow-2xl shadow-red-900/40 max-w-md w-full overflow-hidden animate-fade-in">
        <div className="bg-red-950/30 p-6 border-b border-red-900/30 flex items-start gap-4">
          <div className="p-3 bg-red-500/10 rounded-full shrink-0">
            <ShieldAlert className="w-8 h-8 text-red-500" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-1">High Risk Detected</h3>
            <p className="text-red-200/80 text-sm leading-relaxed">
              The site you are trying to visit has been flagged with a <span className="font-bold text-red-400">High Risk Score</span>.
            </p>
          </div>
          <button 
            onClick={onCancel}
            className="text-slate-500 hover:text-slate-300 transition-colors ml-auto"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="bg-black/40 rounded-lg p-3 mb-6 border border-slate-800">
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Destination URL</p>
            <p className="text-slate-300 font-mono text-sm truncate" title={url}>{url}</p>
          </div>

          <div className="flex items-center gap-3 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg mb-6">
            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
            <p className="text-xs text-amber-200/80">
              Visiting this site may expose you to phishing, malware, or data theft. Proceed with extreme caution.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="flex-1 py-3 px-4 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-medium transition-colors"
            >
              Go Back (Recommended)
            </button>
            <button
              onClick={onProceed}
              className="flex-1 py-3 px-4 bg-red-600/10 hover:bg-red-600/20 border border-red-600/50 text-red-400 hover:text-red-300 rounded-lg font-medium transition-colors"
            >
              Proceed Anyway
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WarningModal;
