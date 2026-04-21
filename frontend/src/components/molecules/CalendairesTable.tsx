'use client';

import React from 'react';

interface PerformancesState {
  monthlyPerformance: Record<string, number>;
  annualPerformance: Record<string, number>;
}

interface CalendairesTableProps {
  post: any;
  postc: any;
  performances: PerformancesState;
  performancesIndices: PerformancesState;
}

const formatValue = (value: any): string => {
  if (value === undefined || value === null || isNaN(parseFloat(String(value)))) return '-';
  return parseFloat(String(value)).toFixed(2) + '%';
};

const getPerfClass = (value: any): string => {
  if (value === undefined || value === null || isNaN(parseFloat(String(value)))) return 'text-gray-400';
  return parseFloat(String(value)) < 0 ? 'text-red-600' : 'text-emerald-600';
};

export function CalendairesTable({ post, postc, performances, performancesIndices }: CalendairesTableProps) {
  const sortedYears = Object.entries(performances.annualPerformance)
    .sort(([year1], [year2]) => parseInt(year2) - parseInt(year1));

  const slicedPostc = postc?.data?.multipliedValues || [];

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="px-3 py-3 text-left font-semibold text-gray-700 sticky left-0 bg-gray-50 z-10">
              Données
            </th>
            {sortedYears.map(([year]) => (
              <th key={year} className="px-4 py-3 text-center font-semibold text-gray-700">
                {year}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {/* Fonds */}
          <tr className="border-b border-gray-100 hover:bg-gray-50">
            <td className="px-3 py-3 font-medium text-gray-900 sticky left-0 bg-white z-10">Fonds</td>
            {sortedYears.map(([year, performance]) => (
              <td key={year} className={`px-4 py-3 text-center font-medium ${getPerfClass(performance)}`}>
                {formatValue(performance)}
              </td>
            ))}
          </tr>

          {/* Catégorie */}
          <tr className="border-b border-gray-100 hover:bg-gray-50 bg-indigo-50/30">
            <td className="px-3 py-3 font-medium text-gray-900 sticky left-0 bg-indigo-50/30 z-10">Catégorie</td>
            {slicedPostc.map((item: any, index: number) => {
              const value = typeof item[1] === 'number' ? item[1] : null;
              return (
                <td key={index} className={`px-4 py-3 text-center ${getPerfClass(value)}`}>
                  {formatValue(value)}
                </td>
              );
            })}
            {/* Fill empty cells if needed */}
            {Array.from({ length: Math.max(0, sortedYears.length - slicedPostc.length) }).map((_, i) => (
              <td key={`empty-cat-${i}`} className="px-4 py-3 text-center text-gray-400">-</td>
            ))}
          </tr>

          {/* Différence Fonds - Catégorie */}
          <tr className="border-b border-gray-200 hover:bg-gray-50">
            <td className="px-3 py-3 text-gray-600 italic sticky left-0 bg-white z-10">Diff. F-C</td>
            {sortedYears.map(([year, fundPerf], index) => {
              const catValue = slicedPostc[index]?.[1];
              if (fundPerf !== undefined && catValue !== undefined && !isNaN(fundPerf) && !isNaN(catValue)) {
                const diff = fundPerf - catValue;
                return (
                  <td key={year} className={`px-4 py-3 text-center italic ${diff < 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                    {diff.toFixed(2)}%
                  </td>
                );
              }
              return <td key={year} className="px-4 py-3 text-center text-gray-400">-</td>;
            })}
          </tr>

          {/* Indice */}
          <tr className="border-b border-gray-100 hover:bg-gray-50 bg-amber-50/30">
            <td className="px-3 py-3 font-medium text-gray-900 sticky left-0 bg-amber-50/30 z-10">Indice</td>
            {sortedYears.map(([year]) => {
              const value = performancesIndices.annualPerformance[year];
              return (
                <td key={year} className={`px-4 py-3 text-center ${getPerfClass(value)}`}>
                  {formatValue(value)}
                </td>
              );
            })}
          </tr>

          {/* Différence Fonds - Indice */}
          <tr className="hover:bg-gray-50">
            <td className="px-3 py-3 text-gray-600 italic sticky left-0 bg-white z-10">Diff. F-I</td>
            {sortedYears.map(([year, fundPerf]) => {
              const indicePerf = performancesIndices.annualPerformance[year];
              if (fundPerf !== undefined && indicePerf !== undefined && !isNaN(fundPerf) && !isNaN(indicePerf)) {
                const diff = fundPerf - indicePerf;
                return (
                  <td key={year} className={`px-4 py-3 text-center italic ${diff < 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                    {diff.toFixed(2)}%
                  </td>
                );
              }
              return <td key={year} className="px-4 py-3 text-center text-gray-400">-</td>;
            })}
          </tr>
        </tbody>
      </table>
    </div>
  );
}