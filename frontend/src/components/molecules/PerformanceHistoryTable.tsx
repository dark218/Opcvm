'use client';

import React from 'react';

interface PerformancesState {
  monthlyPerformance: Record<string, number>;
  annualPerformance: Record<string, number>;
}

interface PerformanceHistoryTableProps {
  performances: PerformancesState;
  performancesIndices: PerformancesState;
}

const MONTHS = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];

export function PerformanceHistoryTable({ performances, performancesIndices }: PerformanceHistoryTableProps) {
  const sortedYears = Object.entries(performances.annualPerformance)
    .sort(([year1], [year2]) => parseInt(year2) - parseInt(year1));

  const formatPerf = (value: number | undefined) => {
    if (typeof value !== 'number') return '-';
    return value.toFixed(2) + '%';
  };

  const getPerfClass = (value: number | undefined) => {
    if (typeof value !== 'number') return 'text-gray-400';
    return value < 0 ? 'text-red-600' : 'text-emerald-600';
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="px-3 py-3 text-left font-semibold text-gray-700 sticky left-0 bg-gray-50 z-10">
              Année
            </th>
            {MONTHS.map((month, index) => (
              <th key={index} className="px-2 py-3 text-center font-semibold text-gray-700 whitespace-nowrap">
                {month}
              </th>
            ))}
            <th className="px-3 py-3 text-center font-semibold text-indigo-700 bg-indigo-50">
              OPC
            </th>
            <th className="px-3 py-3 text-center font-semibold text-amber-700 bg-amber-50">
              Ind
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedYears.map(([year, annualPerf]) => (
            <tr key={year} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
              <td className="px-3 py-3 font-medium text-gray-900 sticky left-0 bg-white z-10">
                {year}
              </td>
              {MONTHS.map((_, monthIndex) => {
                const monthKey = `${year}-${String(monthIndex + 1).padStart(2, '0')}`;
                const monthlyPerf = performances.monthlyPerformance[monthKey];
                return (
                  <td key={monthIndex} className={`px-2 py-3 text-center ${getPerfClass(monthlyPerf)}`}>
                    {formatPerf(monthlyPerf)}
                  </td>
                );
              })}
              <td className={`px-3 py-3 text-center font-semibold bg-indigo-50/50 ${getPerfClass(annualPerf)}`}>
                {formatPerf(annualPerf)}
              </td>
              <td className={`px-3 py-3 text-center font-semibold bg-amber-50/50 ${getPerfClass(performancesIndices.annualPerformance[year])}`}>
                {formatPerf(performancesIndices.annualPerformance[year])}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
