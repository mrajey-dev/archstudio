import React, { useState } from 'react';
import { formatINR } from '../../utils/formatters';

interface DonutSlice {
  label: string;
  value: number;
  color: string;
}

export const ProjectStatusDonut: React.FC<{
  data: { label: string; count: number; color: string }[];
}> = ({ data }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const total = data.reduce((acc, curr) => acc + curr.count, 0);

  if (total === 0) {
    return <div className="p-8 text-center text-slate-400">No project status data</div>;
  }

  // Calculate SVG arc paths
  let accumulatedAngle = 0;
  const radius = 64;
  const strokeWidth = 24;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-2">
      <div className="relative w-44 h-44 flex items-center justify-center">
        <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 160 160">
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="transparent"
            stroke="#f1f5f9"
            strokeWidth={strokeWidth}
          />
          {data.map((item, idx) => {
            const strokeDasharray = `${(item.count / total) * circumference} ${circumference}`;
            const strokeDashoffset = -accumulatedAngle;
            accumulatedAngle += (item.count / total) * circumference;

            return (
              <circle
                key={idx}
                cx="80"
                cy="80"
                r={radius}
                fill="transparent"
                stroke={item.color}
                strokeWidth={hoveredIdx === idx ? strokeWidth + 4 : strokeWidth}
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-300 cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none p-2">
          <span className="text-xl sm:text-2xl font-black text-slate-900 font-mono leading-none">
            {hoveredIdx !== null ? data[hoveredIdx].count : total}
          </span>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1 truncate max-w-[90px]">
            {hoveredIdx !== null ? data[hoveredIdx].label : 'Projects'}
          </span>
        </div>
      </div>

      <div className="flex-1 space-y-2 w-full">
        {data.map((item, idx) => {
          const percent = Math.round((item.count / total) * 100);
          return (
            <div
              key={idx}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className={`flex items-center justify-between p-1 rounded-lg text-xs cursor-pointer transition-colors ${
                hoveredIdx === idx ? 'bg-slate-100 font-medium' : 'hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-slate-700">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-500 text-xs">{percent}%</span>
                <span className="font-semibold text-slate-800">{item.count}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const MonthlyCompletionChart: React.FC<{
  data: { month: string; completed: number; started: number }[];
}> = ({ data }) => {
  const maxVal = Math.max(...data.map(d => Math.max(d.completed, d.started)), 5);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-end gap-4 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-blue-600" />
          <span className="text-slate-600">Started Projects</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-amber-500" />
          <span className="text-slate-600">Completed Projects</span>
        </div>
      </div>

      <div className="grid grid-cols-6 gap-2 sm:gap-4 items-end h-44 pt-4 border-b border-slate-200">
        {data.map((item, idx) => {
          const hStarted = (item.started / maxVal) * 100;
          const hCompleted = (item.completed / maxVal) * 100;

          return (
            <div key={idx} className="flex flex-col items-center h-full justify-end group relative">
              {/* Tooltip */}
              <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-[11px] px-2 py-1 rounded shadow pointer-events-none whitespace-nowrap z-10">
                {item.month}: {item.started} started, {item.completed} completed
              </div>

              <div className="flex items-end gap-1.5 w-full justify-center h-full pb-1">
                <div
                  style={{ height: `${Math.max(hStarted, 6)}%` }}
                  className="w-3 sm:w-4 bg-blue-600 rounded-t-sm transition-all duration-300 group-hover:brightness-110"
                />
                <div
                  style={{ height: `${Math.max(hCompleted, 6)}%` }}
                  className="w-3 sm:w-4 bg-amber-500 rounded-t-sm transition-all duration-300 group-hover:brightness-110"
                />
              </div>
              <span className="text-[11px] font-medium text-slate-500 mt-2">{item.month}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const RevenueVsExpensesChart: React.FC<{
  data: { month: string; revenue: number; expense: number }[];
}> = ({ data }) => {
  const maxVal = Math.max(...data.map(d => Math.max(d.revenue, d.expense)), 1000000);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-end gap-4 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-emerald-600" />
          <span className="text-slate-600">Revenue (₹)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-rose-500" />
          <span className="text-slate-600">Project Expenses (₹)</span>
        </div>
      </div>

      <div className="grid grid-cols-6 gap-2 sm:gap-4 items-end h-44 pt-4 border-b border-slate-200">
        {data.map((item, idx) => {
          const hRev = (item.revenue / maxVal) * 100;
          const hExp = (item.expense / maxVal) * 100;

          return (
            <div key={idx} className="flex flex-col items-center h-full justify-end group relative">
              <div className="absolute -top-12 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-[11px] p-1.5 rounded shadow pointer-events-none whitespace-nowrap z-10">
                <p className="font-semibold">{item.month}</p>
                <p className="text-emerald-300">Rev: {formatINR(item.revenue)}</p>
                <p className="text-rose-300">Exp: {formatINR(item.expense)}</p>
              </div>

              <div className="flex items-end gap-1.5 w-full justify-center h-full pb-1">
                <div
                  style={{ height: `${Math.max(hRev, 8)}%` }}
                  className="w-3.5 sm:w-5 bg-emerald-600 rounded-t-sm transition-all duration-300 group-hover:bg-emerald-500"
                />
                <div
                  style={{ height: `${Math.max(hExp, 8)}%` }}
                  className="w-3.5 sm:w-5 bg-rose-500 rounded-t-sm transition-all duration-300 group-hover:bg-rose-400"
                />
              </div>
              <span className="text-[11px] font-medium text-slate-500 mt-2">{item.month}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const WorkloadBarChart: React.FC<{
  employees: { name: string; department: string; activeTasks: number; activeProjects: number }[];
}> = ({ employees }) => {
  const maxTasks = Math.max(...employees.map(e => e.activeTasks), 4);

  return (
    <div className="space-y-3">
      {employees.slice(0, 5).map((emp, idx) => {
        const percent = Math.min(100, Math.round((emp.activeTasks / maxTasks) * 100));
        const color = percent > 80 ? 'bg-amber-500' : percent > 40 ? 'bg-blue-600' : 'bg-emerald-500';

        return (
          <div key={idx} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="font-medium text-slate-800">{emp.name}</span>
              <span className="text-slate-500">{emp.activeTasks} tasks ({emp.activeProjects} projects)</span>
            </div>
            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${color}`}
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

