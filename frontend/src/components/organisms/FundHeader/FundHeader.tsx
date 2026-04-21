'use client';

import React from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faHeart } from '@fortawesome/free-solid-svg-icons';
import { faHeart as faHeartOutline } from '@fortawesome/free-regular-svg-icons';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { FundDetails } from '@/types';

interface FundHeaderProps {
  fund: FundDetails | null;
  fundId: number;
  rating: number;
  onRatingChange: (rating: number) => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  canFavorite: boolean;
  activeTab?: string;
}

const tabs = [
  { id: 'resume', label: 'Resumé', icon: 'document', href: (id: number) => `/Opcvm/${id}` },
  { id: 'resumeEUR', label: 'Resumé EUR', icon: 'euro', href: (id: number) => `/Opcvm/resumeEUR/${id}` },
  { id: 'resumeUSD', label: 'Resumé USD', icon: 'dollar', href: (id: number) => `/Opcvm/resumeUSD/${id}` },
  { id: 'historique', label: 'Historique', icon: 'clock', href: (id: number) => `/Opcvm/historique/${id}` },
  { id: 'performance', label: 'Performances', icon: 'chart', href: (id: number) => `/Opcvm/performance/${id}` },
  { id: 'portefeuille', label: 'Portefeuille', icon: 'briefcase', href: () => '#' },
  { id: 'investir', label: 'Investir', icon: 'money', href: () => '#', highlight: true },
  { id: 'telecharger', label: 'Télécharger VL', icon: 'download', href: (id: number) => `/Opcvm/telechargervl/${id}` },
  { id: 'documents', label: 'Documents', icon: 'file', href: (id: number) => `/Opcvm/document/${id}` },
];

const TabIcon = ({ type }: { type: string }) => {
  const icons: Record<string, React.ReactNode> = {
    document: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    euro: <span className="text-xs font-bold text-indigo-400">€</span>,
    dollar: <span className="text-xs font-bold text-green-400">$</span>,
    clock: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    chart: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    briefcase: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    money: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    download: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
    ),
    file: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  };
  return <>{icons[type] || null}</>;
};

export function FundHeader({
  fund,
  fundId,
  rating,
  onRatingChange,
  isFavorite,
  onToggleFavorite,
  canFavorite,
  activeTab = 'resume',
}: FundHeaderProps) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 rounded-3xl shadow-2xl border border-slate-700/50 mb-6">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 p-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6">
          <div className="flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
            <svg className="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span className="text-indigo-400 font-medium text-sm">Fonds</span>
            <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-white/70 text-sm">Détails</span>
          </div>
        </div>

        {/* Fund Info */}
        <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6">
          <div className="flex-1">
            {/* Badges */}
            <div className="flex items-center gap-3 mb-4">
              <Badge variant="secondary" className="bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-indigo-300 border-indigo-500/30">
                {fund?.data?.classification || 'OPCVM'}
              </Badge>
              <Badge variant="outline" className="bg-white/5 text-slate-400 border-white/10 font-mono text-xs">
                {fund?.data?.code_ISIN}
              </Badge>
            </div>

            {/* Fund Name */}
            <h1 className="text-3xl lg:text-4xl font-bold text-white mb-4 tracking-tight">
              {fund?.data?.libelle_fond || 'Chargement...'}
            </h1>

            {/* Rating & Favorite */}
            <div className="flex items-center gap-6">
              {/* Star Rating */}
              <div className="flex items-center gap-1 p-2 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
                {[1, 2, 3, 4, 5].map((index) => (
                  <button
                    key={index}
                    onClick={() => onRatingChange(index)}
                    className="p-1 hover:scale-110 transition-transform duration-200"
                  >
                    <FontAwesomeIcon
                      icon={faStar}
                      className={cn(
                        'text-xl transition-colors',
                        index <= rating
                          ? 'text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]'
                          : 'text-slate-600'
                      )}
                    />
                  </button>
                ))}
              </div>

              {/* Favorite Button */}
              {canFavorite && (
                <Button
                  variant="ghost"
                  onClick={onToggleFavorite}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-300',
                    isFavorite
                      ? 'bg-purple-500/20 border-purple-500/50 text-purple-300 hover:bg-purple-500/30'
                      : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-white'
                  )}
                >
                  <FontAwesomeIcon icon={isFavorite ? faHeart : faHeartOutline} />
                  <span className="text-sm font-medium">
                    {isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                  </span>
                </Button>
              )}
            </div>
          </div>

          {/* Value Display */}
          <div className="flex flex-col items-end">
            <span className="text-xs font-medium text-indigo-400 mb-1">Valeur liquidative</span>
            <div className="bg-gradient-to-r from-indigo-50/10 to-purple-50/10 border border-indigo-500/30 rounded-xl px-6 py-3">
              <span className="text-2xl font-bold text-white">
                {fund?.data?.lastValue?.toFixed(2) || '---'}
                <span className="text-lg ml-1 text-indigo-300">
                  {fund?.data?.symboledevise || 'EUR'}
                </span>
              </span>
            </div>
            <span className="text-xs text-slate-400 mt-1 bg-white/5 px-2 py-0.5 rounded-md">
              {fund?.data?.lastDate || '---'}
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-8">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              const isHighlight = tab.highlight;

              return (
                <Link
                  key={tab.id}
                  href={tab.href(fundId)}
                  className={cn(
                    'group px-5 py-3 font-medium rounded-xl transition-all duration-300 no-underline',
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25'
                      : isHighlight
                        ? 'bg-gradient-to-r from-emerald-500/10 to-teal-500/10 text-emerald-300 border border-emerald-500/30 hover:from-emerald-500/20 hover:to-teal-500/20'
                        : 'bg-white/5 hover:bg-white/10 backdrop-blur-sm text-slate-300 hover:text-white border border-white/10 hover:border-indigo-500/50'
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span className={cn(
                      'transition-colors',
                      isActive ? 'text-white' : 'text-slate-400 group-hover:text-indigo-400'
                    )}>
                      <TabIcon type={tab.icon} />
                    </span>
                    {tab.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
