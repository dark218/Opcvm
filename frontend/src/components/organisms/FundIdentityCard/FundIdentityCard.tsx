'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { FundDetails } from '@/types';

interface FundIdentityCardProps {
  fund: FundDetails | null;
}

interface InfoRowProps {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
  iconBg?: string;
}

const InfoRow = ({ icon, label, value, iconBg = 'bg-blue-100' }: InfoRowProps) => (
  <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
    <div className={`w-8 h-8 rounded-lg ${iconBg} flex items-center justify-center flex-shrink-0`}>
      {icon}
    </div>
    <div className="flex-1 min-w-0">
      <span className="text-xs font-medium text-gray-500">{label}</span>
      <div className="text-sm font-semibold text-gray-900">{value}</div>
    </div>
  </div>
);

export function FundIdentityCard({ fund }: FundIdentityCardProps) {
  if (!fund) {
    return (
      <Card className="animate-pulse">
        <CardHeader>
          <div className="h-6 bg-gray-200 rounded w-1/3" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-16 bg-gray-100 rounded-xl" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const data = fund.data;

  return (
    <Card className="border border-gray-200 shadow-sm overflow-hidden">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <CardTitle className="text-base font-semibold text-gray-900">
                Fiche d&apos;identité
              </CardTitle>
              <p className="text-xs text-gray-500">Informations détaillées du fonds</p>
            </div>
          </div>

          {/* Value Badge */}
          <div className="flex flex-col items-end">
            <span className="text-xs font-medium text-indigo-600 mb-1">Valeur liquidative</span>
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl px-4 py-2">
              <span className="text-lg font-bold text-indigo-700">
                {data?.lastValue?.toFixed(2)} {data?.symboledevise || 'EUR'}
              </span>
            </div>
            <Badge variant="secondary" className="mt-1 text-xs">
              {data?.lastDate}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Left Column */}
          <div className="space-y-3">
            <InfoRow
              icon={<svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>}
              label="Société de gestion"
              value={
                <Link
                  href={`/Fundmanager/${data?.societe_gestion?.replace(/ /g, '-')}`}
                  className="text-indigo-600 hover:text-indigo-800 no-underline"
                >
                  {data?.societe_gestion}
                </Link>
              }
            />

            <InfoRow
              icon={<svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
              label="Pays"
              value={data?.pays}
              iconBg="bg-green-100"
            />

            <InfoRow
              icon={<svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>}
              label="Catégorie"
              value={data?.categorie_libelle}
              iconBg="bg-purple-100"
            />

            <InfoRow
              icon={<svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>}
              label="Gérant"
              value={data?.nom_gerant || 'Non spécifié'}
              iconBg="bg-orange-100"
            />
          </div>

          {/* Right Column */}
          <div className="space-y-3">
            <InfoRow
              icon={<svg className="w-4 h-4 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>}
              label="Régulateur"
              value={
                data?.sitewebregulateur ? (
                  <a href={data.sitewebregulateur} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 no-underline">
                    {data?.regulateur}
                  </a>
                ) : data?.regulateur
              }
              iconBg="bg-cyan-100"
            />

            <InfoRow
              icon={<svg className="w-4 h-4 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
              label="Périodicité"
              value={data?.periodicite}
              iconBg="bg-pink-100"
            />

            <InfoRow
              icon={<svg className="w-4 h-4 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>}
              label="Minimum investissement"
              value={data?.minimum_investissement ? `${data.minimum_investissement.toLocaleString()} ${data?.symboledevise || 'EUR'}` : 'Non spécifié'}
              iconBg="bg-yellow-100"
            />

            <InfoRow
              icon={<svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>}
              label="Structure"
              value={data?.structure_fond || 'Non spécifié'}
              iconBg="bg-indigo-100"
            />
          </div>
        </div>

        {/* Fees Section */}
        <div className="mt-6 pt-4 border-t border-gray-100">
          <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Frais
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: 'Gestion', value: data?.frais_gestion },
              { label: 'Souscription', value: data?.frais_souscription },
              { label: 'Entrée', value: data?.frais_entree },
              { label: 'Sortie', value: data?.frais_sortie },
            ].map((fee) => (
              <div key={fee.label} className="bg-gray-50 rounded-lg p-3 text-center">
                <div className="text-xs text-gray-500 mb-1">{fee.label}</div>
                <div className="text-sm font-semibold text-gray-900">
                  {fee.value != null ? `${fee.value}%` : '-'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
