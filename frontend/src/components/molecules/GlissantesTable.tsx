'use client';

import React from 'react';

interface GlissantesTableProps {
  post: any;
  posti: any;
}

const formatValue = (value: any): string => {
  if (value === undefined || value === null || isNaN(parseFloat(value))) return '-';
  return parseFloat(value).toFixed(2) + '%';
};

const getPerfClass = (value: any): string => {
  if (value === undefined || value === null || isNaN(parseFloat(value))) return 'text-gray-400';
  return parseFloat(value) < 0 ? 'text-red-600' : 'text-emerald-600';
};

const calculateDiff = (val1: any, val2: any): { value: string; className: string } => {
  const v1 = parseFloat(val1);
  const v2 = parseFloat(val2);
  if (isNaN(v1) || isNaN(v2)) return { value: '-', className: 'text-gray-400' };
  const diff = v1 - v2;
  return {
    value: diff.toFixed(2) + '%',
    className: diff < 0 ? 'text-red-600' : 'text-emerald-600',
  };
};

export function GlissantesTable({ post, posti }: GlissantesTableProps) {
  const perf = post?.data?.performances?.data;
  const perfCat = perf?.performancesCategorie?.[0];

  const columns = [
    { key: 'label', label: '' },
    { key: 'veille', label: 'Veille' },
    { key: '4sem', label: '4 sem' },
    { key: '3mois', label: '3 mois' },
    { key: '6mois', label: '6 mois' },
    { key: 'ytd', label: 'YTD' },
    { key: '1an', label: '1 an' },
    { key: '3ans', label: '3 ans' },
    { key: '5ans', label: '5 ans' },
    { key: '8ans', label: '8 ans' },
    { key: '10ans', label: '10 ans' },
  ];

  const fundRow = {
    label: 'Fonds',
    veille: perf?.perfVeille,
    '4sem': perf?.perf4Semaines,
    '3mois': perf?.perf3Mois,
    '6mois': perf?.perf6Mois,
    ytd: perf?.perf1erJanvier,
    '1an': perf?.perf1An,
    '3ans': perf?.perf3Ans,
    '5ans': perf?.perf5Ans,
    '8ans': perf?.perf8Ans,
    '10ans': perf?.perf10Ans,
  };

  const catRow = {
    label: 'Catégorie',
    veille: perfCat?.moyenne_perfveille,
    '4sem': perfCat?.moyenne_perf4s,
    '3mois': perfCat?.moyenne_perf3m,
    '6mois': perfCat?.moyenne_perf6m,
    ytd: perfCat?.moyenne_ytd,
    '1an': perfCat?.moyenne_perf1an,
    '3ans': perfCat?.moyenne_perf3ans,
    '5ans': perfCat?.moyenne_perf5ans,
    '8ans': perfCat?.moyenne_perf8ans,
    '10ans': perfCat?.moyenne_perf10ans,
  };

  const indiceRow = {
    label: 'Indice',
    veille: posti?.data?.perfVeille,
    '4sem': posti?.data?.perf4Semaines,
    '3mois': posti?.data?.perf3Mois,
    '6mois': posti?.data?.perf6Mois,
    ytd: posti?.data?.perf1erJanvier,
    '1an': posti?.data?.perf1An,
    '3ans': posti?.data?.perf3Ans,
    '5ans': posti?.data?.perf5Ans,
    '8ans': posti?.data?.perf8Ans,
    '10ans': posti?.data?.perf10Ans,
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="px-3 py-3 text-left font-semibold text-gray-700 sticky left-0 bg-gray-50 z-10 min-w-[120px]">
              Cumulées au {post?.data?.lastDate}
            </th>
            {columns.slice(1).map((col) => (
              <th key={col.key} className="px-3 py-3 text-center font-semibold text-gray-700 whitespace-nowrap">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {/* Fonds */}
          <tr className="border-b border-gray-100 hover:bg-gray-50">
            <td className="px-3 py-3 font-medium text-gray-900 sticky left-0 bg-white z-10">Fonds</td>
            {columns.slice(1).map((col) => (
              <td key={col.key} className={`px-3 py-3 text-center font-medium ${getPerfClass(fundRow[col.key as keyof typeof fundRow])}`}>
                {formatValue(fundRow[col.key as keyof typeof fundRow])}
              </td>
            ))}
          </tr>

          {/* Catégorie */}
          <tr className="border-b border-gray-100 hover:bg-gray-50 bg-indigo-50/30">
            <td className="px-3 py-3 font-medium text-gray-900 sticky left-0 bg-indigo-50/30 z-10">Catégorie</td>
            {columns.slice(1).map((col) => (
              <td key={col.key} className={`px-3 py-3 text-center ${getPerfClass(catRow[col.key as keyof typeof catRow])}`}>
                {formatValue(catRow[col.key as keyof typeof catRow])}
              </td>
            ))}
          </tr>

          {/* Différence Fonds - Catégorie */}
          <tr className="border-b border-gray-200 hover:bg-gray-50">
            <td className="px-3 py-3 text-gray-600 italic sticky left-0 bg-white z-10">Diff. F-C</td>
            {columns.slice(1).map((col) => {
              const diff = calculateDiff(fundRow[col.key as keyof typeof fundRow], catRow[col.key as keyof typeof catRow]);
              return (
                <td key={col.key} className={`px-3 py-3 text-center italic ${diff.className}`}>
                  {diff.value}
                </td>
              );
            })}
          </tr>

          {/* Indice */}
          <tr className="border-b border-gray-100 hover:bg-gray-50 bg-amber-50/30">
            <td className="px-3 py-3 font-medium text-gray-900 sticky left-0 bg-amber-50/30 z-10">Indice</td>
            {columns.slice(1).map((col) => (
              <td key={col.key} className={`px-3 py-3 text-center ${getPerfClass(indiceRow[col.key as keyof typeof indiceRow])}`}>
                {formatValue(indiceRow[col.key as keyof typeof indiceRow])}
              </td>
            ))}
          </tr>

          {/* Différence Fonds - Indice */}
          <tr className="hover:bg-gray-50">
            <td className="px-3 py-3 text-gray-600 italic sticky left-0 bg-white z-10">Diff. F-I</td>
            {columns.slice(1).map((col) => {
              const diff = calculateDiff(fundRow[col.key as keyof typeof fundRow], indiceRow[col.key as keyof typeof indiceRow]);
              return (
                <td key={col.key} className={`px-3 py-3 text-center italic ${diff.className}`}>
                  {diff.value}
                </td>
              );
            })}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
