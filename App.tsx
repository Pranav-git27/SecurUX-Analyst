import React, { useState } from 'react';
import { Shield, Search, Globe, Code2, Loader2, AlertOctagon } from 'lucide-react';
import { analyzeContent } from './services/geminiService';
import { AnalysisResult, HistoryItem, RiskLevel } from './types';
import RiskGauge from './components/RiskGauge';
import ResultSection from './components/ResultSection';
import HistoryLog from './components/HistoryLog';
import WarningModal from './components/WarningModal';

const App: React.FC = () => {
  const [inputType, setInputType] = useState<'url' | 'html'>('url');
  const [content, setContent] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  
  // Warning Modal State
  const [warningUrl, setWarningUrl] = useState<string | null>(null);

  // Function to determine background style based on risk score
  const getBackgroundStyles = () => {
    if (!result) return 'bg-slate-950';

    // Transition values
    const transition = 'transition-colors duration-1000 ease-in-out';
    
    // High Risk (> 70) - Red tint
    if (result.overallRiskScore >= 70) {
      return `${transition} bg-[#1a0505]`;
    }
    // Low Risk (< 30) - Green tint
    if (result.overallRiskScore <= 30) {
      return `${transition} bg-[#021c10]`;
    }
    // Medium Risk - Amber/Slate mix
    return `${transition} bg-[#1c1202]`;
  };

  const getGlowColor = () => {
    if (!result) return 'shadow-cyan-500/20';
    if (result.overallRiskScore >= 70) return 'shadow-red-500/20';
    if (result.overallRiskScore <= 30) return 'shadow-emerald-500/20';
    return 'shadow-amber-500/20';
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      const data = await analyzeContent(content, inputType);
      setResult(data);

      // Add to history
      const newItem: HistoryItem = {
        id: crypto.randomUUID(),
        target: inputType === 'url' ? content : 'Code/Text Snippet',
        score: data.overallRiskScore,
        level: data.riskLevel,
        timestamp: Date.now()
      };
      setHistory(prev => [newItem, ...prev]);

    } catch (err: any) {
      setError("Analysis failed. Please try again later. Ensure your API key is valid.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleDeleteHistory = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const handleHistoryLinkClick = (item: HistoryItem) => {
    if (item.level === RiskLevel.HIGH) {
      setWarningUrl(item.target);
    } else {
      window.open(item.target, '_blank', 'noopener,noreferrer');
    }
  };

  const proceedWithRisk = () => {
    if (warningUrl) {
      window.open(warningUrl, '_blank', 'noopener,noreferrer');
      setWarningUrl(null);
    }
  };

  return (
    <div className={`min-h-screen text-slate-200 font-sans selection:bg-cyan-500/30 ${getBackgroundStyles()}`}>
      
      {/* Warning Modal */}
      {warningUrl && (
        <WarningModal 
          url={warningUrl}
          onCancel={() => setWarningUrl(null)}
          onProceed={proceedWithRisk}
        />
      )}

      {/* Dynamic Background Overlay for extra atmosphere */}
      <div className="fixed inset-0 pointer-events-none opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-700 via-transparent to-transparent" />

      {/* Header */}
      <header className="border-b border-slate-800/50 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`bg-white/5 p-2 rounded-lg border border-white/10 transition-colors duration-700`}>
              <Shield className={`w-6 h-6 transition-colors duration-700 ${
                !result ? 'text-cyan-400' :
                result.riskLevel === RiskLevel.HIGH ? 'text-red-400' :
                result.riskLevel === RiskLevel.LOW ? 'text-emerald-400' : 'text-amber-400'
              }`} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">SecurUX Analyst</h1>
              <p className="text-xs text-slate-400">Cybersecurity & Usability Audit AI</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-10 relative z-10">
        
        {/* Input Section */}
        <section className="max-w-3xl mx-auto mb-12">
          <div className={`bg-slate-900/80 backdrop-blur-sm rounded-2xl p-1 shadow-2xl border border-slate-800 transition-shadow duration-700 ${getGlowColor()}`}>
            <div className="flex border-b border-slate-800">
              <button
                onClick={() => setInputType('url')}
                className={`flex-1 py-3 px-6 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${
                  inputType === 'url' ? 'bg-slate-800 text-cyan-400' : 'text-slate-400 hover:text-slate-200'
                } rounded-tl-xl`}
              >
                <Globe className="w-4 h-4" />
                Analyze URL
              </button>
              <button
                onClick={() => setInputType('html')}
                className={`flex-1 py-3 px-6 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${
                  inputType === 'html' ? 'bg-slate-800 text-cyan-400' : 'text-slate-400 hover:text-slate-200'
                } rounded-tr-xl`}
              >
                <Code2 className="w-4 h-4" />
                Analyze Code/Text
              </button>
            </div>
            
            <form onSubmit={handleAnalyze} className="p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  {inputType === 'url' ? 'Target Website URL' : 'Paste HTML Source or Text Content'}
                </label>
                {inputType === 'url' ? (
                  <input
                    type="url"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="https://example.com"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
                  />
                ) : (
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="<html>...</html> or Copy-pasted website text"
                    rows={6}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all font-mono text-sm"
                  />
                )}
              </div>
              
              <button
                type="submit"
                disabled={isAnalyzing || !content}
                className={`w-full py-4 rounded-lg font-bold text-white flex items-center justify-center gap-2 transition-all duration-300 ${
                  isAnalyzing || !content
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    : result && result.riskLevel === RiskLevel.HIGH 
                      ? 'bg-red-600 hover:bg-red-500 shadow-lg shadow-red-500/20'
                      : 'bg-cyan-600 hover:bg-cyan-500 shadow-lg shadow-cyan-500/20'
                }`}
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analyzing Assets...
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5" />
                    Run Security & UX Audit
                  </>
                )}
              </button>
            </form>
          </div>
        </section>

        {/* Error State */}
        {error && (
          <div className="max-w-3xl mx-auto mb-8 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center gap-3 text-red-400 backdrop-blur-sm">
            <AlertOctagon className="w-6 h-6 flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Results Dashboard */}
        {result && (
          <div className="animate-fade-in space-y-8 mb-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Summary Card */}
              <div className="md:col-span-2 bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-xl p-6 shadow-lg">
                <h2 className="text-lg font-bold text-white mb-4">Executive Summary</h2>
                <p className="text-slate-300 leading-relaxed text-lg">
                  {result.summary}
                </p>
              </div>

              {/* Gauge */}
              <div className="md:col-span-1">
                <RiskGauge score={result.overallRiskScore} level={result.riskLevel} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Issues Column */}
              <div>
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-red-400" />
                  Vulnerabilities Found
                </h3>
                <ResultSection
                  title="Security Risks"
                  items={result.securityIssues}
                  type="security"
                />
                <ResultSection
                  title="UI/UX Friction Points"
                  items={result.uiUxIssues}
                  type="uiux"
                />
              </div>

              {/* Suggestions Column */}
              <div>
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-green-400" />
                  Remediation Plan
                </h3>
                 <ResultSection
                  title="Security Improvements"
                  items={result.securityImprovementSuggestions}
                  type="improvement"
                />
                 <ResultSection
                  title="UI/UX Guidelines"
                  items={result.uiUxImprovementGuidelines}
                  type="improvement"
                />
              </div>
            </div>
          </div>
        )}

        {/* History Log Section */}
        {history.length > 0 && (
          <section className="max-w-3xl mx-auto pt-8 border-t border-slate-800/50">
             <HistoryLog 
               history={history} 
               onSelect={() => {}} 
               onDelete={handleDeleteHistory}
               onLinkClick={handleHistoryLinkClick}
             />
          </section>
        )}

      </main>
    </div>
  );
};

export default App;
