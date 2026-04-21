'use client';

import React from 'react';

interface RatiosTableProps {
  post: any;
  posti: any;
  title: string;
  showCategory?: boolean;
}

const formatValue = (value: any, suffix = ''): string => {
  if (value === undefined || value === null || isNaN(parseFloat(value))) return '-';
  return parseFloat(value).toFixed(2) + suffix;
};

const getPerfClass = (value: any, inverse = false): string => {
  if (value === undefined || value === null || isNaN(parseFloat(value))) return 'text-gray-400';
  const isNegative = parseFloat(value) < 0;
  if (inverse) {
    return isNegative ? 'text-emerald-600' : 'text-red-600';
  }
  return isNegative ? 'text-red-600' : 'text-emerald-600';
};

interface RatioRow {
  label: string;
  fund1a?: any;
  fund3a?: any;
  fund5a?: any;
  cat1a?: any;
  cat3a?: any;
  cat5a?: any;
  ind1a?: any;
  ind3a?: any;
  ind5a?: any;
  suffix?: string;
  inverseColor?: boolean;
}

export function RatiosTable({ post, posti, title, showCategory = true }: RatiosTableProps) {
  const perfCat = post?.data?.performances?.data?.performancesCategorie?.[0];
  const ratios1a = post?.data?.ratios1a?.data;
  const ratios3a = post?.data?.ratios3a?.data;
  const ratios5a = post?.data?.ratios5a?.data;

  const perfRows: RatioRow[] = [
    {
      label: 'Perf. Annualisée',
      fund1a: post?.data?.performances?.data?.perfAnnualizedtodate1An,
      fund3a: post?.data?.performances?.data?.perfAnnualizedtodate3Ans,
      fund5a: post?.data?.performances?.data?.perfAnnualizedtodate5Ans,
      cat1a: perfCat?.moyenne_perfannu1an,
      cat3a: perfCat?.moyenne_perfannu3an,
      cat5a: perfCat?.moyenne_perfannu5an,
      ind1a: posti?.data?.perfAnnualizedtodate1An,
      ind3a: posti?.data?.perfAnnualizedtodate3Ans,
      ind5a: posti?.data?.perfAnnualizedtodate5Ans,
      suffix: '%',
    },
    {
      label: 'Volatilité',
      fund1a: ratios1a?.volatility,
      fund3a: ratios3a?.volatility,
      fund5a: ratios5a?.volatility,
      cat1a: perfCat?.moyenne_volatility1an,
      cat3a: perfCat?.moyenne_volatility3an,
      cat5a: perfCat?.moyenne_volatility5an,
      ind1a: ratios1a?.volatilityInd,
      ind3a: ratios3a?.volatilityInd,
      ind5a: ratios5a?.volatilityInd,
      suffix: '%',
      inverseColor: true,
    },
    {
      label: 'Perte Maximum',
      fund1a: ratios1a?.maxDrawdown,
      fund3a: ratios3a?.maxDrawdown,
      fund5a: ratios5a?.maxDrawdown,
      cat1a: perfCat?.moyenne_pertemax1an,
      cat3a: perfCat?.moyenne_pertemax3an,
      cat5a: perfCat?.moyenne_pertemax5an,
      ind1a: ratios1a?.maxDrawdownInd,
      ind3a: ratios3a?.maxDrawdownInd,
      ind5a: ratios5a?.maxDrawdownInd,
      suffix: '%',
    },
  ];

  const ratioRows: RatioRow[] = [
    {
      label: 'Ratio de Sharpe',
      fund1a: ratios1a?.ratioSharpe,
      fund3a: ratios3a?.ratioSharpe,
      fund5a: ratios5a?.ratioSharpe,
      suffix: '',
    },
    {
      label: 'Tracking Error',
      fund1a: ratios1a?.trackingError,
      fund3a: ratios3a?.trackingError,
      fund5a: ratios5a?.trackingError,
      suffix: '%',
    },
    {
      label: 'Ratio d\'Information',
      fund1a: ratios1a?.info,
      fund3a: ratios3a?.info,
      fund5a: ratios5a?.info,
      suffix: '',
    },
    {
      label: 'Up Capture Ratio',
      fund1a: ratios1a?.UpCaptureRatio,
      fund3a: ratios3a?.UpCaptureRatio,
      fund5a: ratios5a?.UpCaptureRatio,
      suffix: '%',
    },
    {
      label: 'Down Capture Ratio',
      fund1a: ratios1a?.DownCaptureRatio,
      fund3a: ratios3a?.DownCaptureRatio,
      fund5a: ratios5a?.DownCaptureRatio,
      suffix: '%',
      inverseColor: true,
    },
    {
      label: 'Alpha',
      fund1a: ratios1a?.alpha,
      fund3a: ratios3a?.alpha,
      fund5a: ratios5a?.alpha,
      suffix: '%',
    },
    {
      label: 'Beta',
      fund1a: ratios1a?.beta,
      fund3a: ratios3a?.beta,
      fund5a: ratios5a?.beta,
      suffix: '',
    },
    {
      label: 'R²',
      fund1a: ratios1a?.rCarre,
      fund3a: ratios3a?.rCarre,
      fund5a: ratios5a?.rCarre,
      suffix: '',
    },
  ];

  const renderSection = (sectionTitle: string, rows: RatioRow[], showCatInd: boolean) => (
    <div className="mb-6">
      <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <span className="w-1 h-4 bg-indigo-600 rounded-full"></span>
        {sectionTitle}
      </h4>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-3 py-2 text-left font-semibold text-gray-700"></th>
              <th className="px-3 py-2 text-center font-semibold text-gray-700">1 an</th>
              <th className="px-3 py-2 text-center font-semibold text-gray-700">3 ans</th>
              <th className="px-3 py-2 text-center font-semibold text-gray-700">5 ans</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <React.Fragment key={idx}>
                {/* Fonds */}
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-3 py-2 font-medium text-gray-900">{row.label}</td>
                  <td className={`px-3 py-2 text-center ${getPerfClass(row.fund1a, row.inverseColor)}`}>
                    {formatValue(row.fund1a, row.suffix)}
                  </td>
                  <td className={`px-3 py-2 text-center ${getPerfClass(row.fund3a, row.inverseColor)}`}>
                    {formatValue(row.fund3a, row.suffix)}
                  </td>
                  <td className={`px-3 py-2 text-center ${getPerfClass(row.fund5a, row.inverseColor)}`}>
                    {formatValue(row.fund5a, row.suffix)}
                  </td>
                </tr>
                {/* Catégorie */}
                {showCatInd && row.cat1a !== undefined && (
                  <tr className="border-b border-gray-100 hover:bg-gray-50 bg-indigo-50/30">
                    <td className="px-3 py-2 text-gray-600 pl-6">Catégorie</td>
                    <td className={`px-3 py-2 text-center ${getPerfClass(row.cat1a, row.inverseColor)}`}>
                      {formatValue(row.cat1a, row.suffix)}
                    </td>
                    <td className={`px-3 py-2 text-center ${getPerfClass(row.cat3a, row.inverseColor)}`}>
                      {formatValue(row.cat3a, row.suffix)}
                    </td>
                    <td className={`px-3 py-2 text-center ${getPerfClass(row.cat5a, row.inverseColor)}`}>
                      {formatValue(row.cat5a, row.suffix)}
                    </td>
                  </tr>
                )}
                {/* Indice */}
                {showCatInd && row.ind1a !== undefined && (
                  <tr className="border-b border-gray-100 hover:bg-gray-50 bg-amber-50/30">
                    <td className="px-3 py-2 text-gray-600 pl-6">Indice</td>
                    <td className={`px-3 py-2 text-center ${getPerfClass(row.ind1a, row.inverseColor)}`}>
                      {formatValue(row.ind1a, row.suffix)}
                    </td>
                    <td className={`px-3 py-2 text-center ${getPerfClass(row.ind3a, row.inverseColor)}`}>
                      {formatValue(row.ind3a, row.suffix)}
                    </td>
                    <td className={`px-3 py-2 text-center ${getPerfClass(row.ind5a, row.inverseColor)}`}>
                      {formatValue(row.ind5a, row.suffix)}
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div>
      {renderSection('Performance & Risque', perfRows, showCategory)}
      {renderSection('Ratios', ratioRows, false)}
    </div>
  );
}
