import React from 'react';

const MetricCard = ({ title, value, trend, description, colorClass, icon }) => {
  return (
    <div className={`p-4 rounded-lg border ${colorClass.border} bg-slate-800 flex flex-col gap-2`}>
      <div className="flex justify-between items-center">
        <h3 className={`text-lg font-semibold ${colorClass.text}`}>{title}</h3>
        {icon}
      </div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-sm text-gray-400">{trend > 0 ? `+${trend}%` : `${trend}%`} {description}</p>
    </div>
  );
};

export default MetricCard;
