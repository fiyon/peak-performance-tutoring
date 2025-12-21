import React from 'react'

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SeasonalGrowthCharts = () => {
    const data = [
  { term: 'Aug 2024', students: 45 },
  { term: 'Dec 2024', students: 25 },
  { term: 'Apr 2025', students: 36 },
  { term: 'Aug 2025', students: 34 },
  { term: 'Dec 2025', students: 75 },
  { term: 'Apr 2026', students: "" },
  { term: 'Aug 2026', students: "" },
];
  return (
    <div className="w-full h-80 bg-slate-800 p-4 rounded-xl ">
      <h2 className="text-teal-400 font-semibold uppercase mb-4 tracking-wider">Student Enrollment Trend</h2>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#818cf8" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
          <XAxis 
            dataKey="term" 
            stroke="#64748b" 
            tick={{fill: '#94a3b8'}} 
          />
          <YAxis 
            stroke="#64748b" 
            tick={{fill: '#94a3b8'}} 
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', color: '#f1f5f9' }}
            itemStyle={{ color: '#2dd4bf' }}
          />
          <Area 
            type="monotone" 
            dataKey="students" 
            stroke="#2dd4bf" 
            fillOpacity={1} 
            fill="url(#colorStudents)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SeasonalGrowthCharts