import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { RiskLevel } from '../types';

interface RiskGaugeProps {
  score: number;
  level: RiskLevel;
}

const RiskGauge: React.FC<RiskGaugeProps> = ({ score, level }) => {
  // Data for the semi-circle gauge
  const data = [
    { name: 'Score', value: score },
    { name: 'Remaining', value: 100 - score },
  ];

  const getColor = (s: number) => {
    if (s < 30) return '#10b981'; // Green (Low Risk)
    if (s < 70) return '#f59e0b'; // Amber (Medium Risk)
    return '#ef4444'; // Red (High Risk)
  };

  const color = getColor(score);

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-slate-800 rounded-xl shadow-lg border border-slate-700">
      <h3 className="text-slate-400 text-sm uppercase tracking-wider font-semibold mb-2">Overall Risk Score</h3>
      <div className="relative w-48 h-24">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="100%"
              startAngle={180}
              endAngle={0}
              innerRadius={60}
              outerRadius={80}
              paddingAngle={0}
              dataKey="value"
              stroke="none"
            >
              <Cell key="cell-0" fill={color} />
              <Cell key="cell-1" fill="#334155" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute bottom-0 left-0 w-full text-center transform translate-y-2">
          <span className="text-4xl font-bold text-white">{score}</span>
          <span className="text-slate-400 text-sm">/100</span>
        </div>
      </div>
      <div className={`mt-6 px-4 py-1 rounded-full text-sm font-bold border ${
        level === RiskLevel.HIGH ? 'bg-red-500/20 text-red-400 border-red-500/50' :
        level === RiskLevel.MEDIUM ? 'bg-amber-500/20 text-amber-400 border-amber-500/50' :
        'bg-green-500/20 text-green-400 border-green-500/50'
      }`}>
        {level.toUpperCase()} RISK
      </div>
    </div>
  );
};

export default RiskGauge;
