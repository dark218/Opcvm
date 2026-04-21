'use client';

import Link from 'next/link';
import React, { Fragment, useEffect, useState } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import Select from 'react-select';
import Header from '../../../Header';
import { urlsite } from '@/app/constants';
import { Modal, Button } from 'react-bootstrap';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import Head from 'next/head';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useResumeDeviseData, useAuth } from '@/lib/hooks';
import { determineClasseSRRI } from '@/lib/utils';
import {
  SectionCard,
  PerformanceTable,
  ClassementTable,
  IndicatorsList,
} from '@/components/molecules';

// ============================================
// TYPES
// ============================================
interface PageProps {
  params: {
    fondId: number;
  };
}

interface FundOption {
  value: number;
  label: string;
}

// ============================================
// COMPOSANTS INTERNES
// ============================================

// Composant pour les onglets de navigation
function FundTabs({ id, activeTab = 'resumeUSD' }: { id: number; activeTab?: string }) {
  const tabs = [
    { key: 'resume', label: 'Résumé', href: `/Opcvm/${id}` },
    { key: 'resumeEUR', label: 'Résumé EUR', href: `/Opcvm/resumeEUR/${id}` },
    { key: 'resumeUSD', label: 'Résumé USD', href: `/Opcvm/resumeUSD/${id}` },
    { key: 'historique', label: 'Historique', href: `/Opcvm/historique/${id}` },
    { key: 'performance', label: 'Performances', href: `/Opcvm/performance/${id}` },
    { key: 'telechargervl', label: 'Télécharger VL', href: `/Opcvm/telechargervl/${id}` },
    { key: 'document', label: 'Documents', href: `/Opcvm/document/${id}` },
  ];

  return (
    <div className="flex gap-6 mb-6 border-b border-gray-200 overflow-x-auto">
      {tabs.map((tab) => (
        <Link
          key={tab.key}
          href={tab.href}
          className={`pb-4 font-medium whitespace-nowrap no-underline transition-colors ${
            activeTab === tab.key
              ? 'text-gray-900 border-b-2 border-indigo-600 font-semibold'
              : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          {tab.label}
        </Link>
      ))}
    </div>
  );
}

// Composant pour le sélecteur de période
function PeriodSelector({
  selectedPeriod,
  onSelect,
}: {
  selectedPeriod: string;
  onSelect: (period: string) => void;
}) {
  const periods = [
    { key: '1 year', label: '1 an' },
    { key: '3 years', label: '3 ans' },
    { key: '5 years', label: '5 ans' },
    { key: 'all', label: 'Origine' },
  ];

  return (
    <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
      {periods.map((period) => (
        <button
          key={period.key}
          onClick={() => onSelect(period.key)}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
            selectedPeriod === period.key
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          {period.label}
        </button>
      ))}
    </div>
  );
}

// Composant pour l'indicateur SRRI
function SRRIIndicator({ volatility }: { volatility: number }) {
  const srriIndex = determineClasseSRRI(volatility || 0);

  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5, 6, 7].map((num) => (
        <div
          key={num}
          className={`w-6 h-6 flex items-center justify-center text-xs font-bold rounded ${
            num <= srriIndex
              ? 'bg-indigo-600 text-white'
              : 'bg-gray-200 text-gray-500'
          }`}
        >
          {num}
        </div>
      ))}
    </div>
  );
}

// Composant pour le tableau des meilleurs fonds
function BestFundsTable({ funds }: { funds: any[] }) {
  if (!funds?.length) return null;

  const formatPerf = (value: number | undefined) => {
    if (typeof value !== 'number') return <span className="text-sm text-gray-400">-</span>;
    const formatted = value.toFixed(2) + '%';
    const isPositive = value >= 0;
    return (
      <span
        className={`text-sm font-bold px-2 py-1 rounded-lg ${
          isPositive ? 'text-emerald-600 bg-emerald-50' : 'text-red-600 bg-red-50'
        }`}
      >
        {formatted}
      </span>
    );
  };

  return (
    <div className="space-y-2">
      {funds.map((fond, index) => (
        <a
          key={index}
          href={`/Opcvm/${fond.id}`}
          className="grid grid-cols-6 gap-2 items-center p-3 rounded-xl bg-gray-50 hover:bg-gradient-to-r hover:from-amber-50 hover:to-yellow-50 transition-all duration-200 cursor-pointer group no-underline"
        >
          <div className="col-span-1 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-bold">{index + 1}</span>
            </div>
            <span className="text-sm font-medium text-gray-800 group-hover:text-amber-700 truncate">
              {fond.nom_fond}
            </span>
          </div>
          <div className="text-center">{formatPerf(fond.performance_annualisee)}</div>
          <div className="text-center">{formatPerf(fond.performance_1_an)}</div>
          <div className="text-center">{formatPerf(fond.performance_3_ans)}</div>
          <div className="text-center">{formatPerf(fond.performance_ytd)}</div>
          <div className="text-center">
            <span
              className={`text-sm font-bold px-2 py-1 rounded-lg ${
                typeof fond.volatility3an === 'number'
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-400'
              }`}
            >
              {typeof fond.volatility3an === 'number' ? fond.volatility3an.toFixed(2) : '-'}
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export default function ResumeUSDView(props: PageProps) {
  const id = props.params.fondId;
  const devise = 'USD';

  // Hooks personnalisés
  const { userId } = useAuth();
  const {
    post,
    postc,
    classement,
    fundsOptions,
    filteredData,
    base100Data,
    selectedPeriod,
    setSelectedPeriod,
    isFavorite,
    toggleFavorite,
    isDateAvailable,
    exportToCsv,
  } = useResumeDeviseData(id, devise);

  // États locaux pour les modales
  const [selectedFund, setSelectedFund] = useState<FundOption | null>(null);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [showFavoritePopup, setShowFavoritePopup] = useState(false);
  const [favoriteAction, setFavoriteAction] = useState<'add' | 'remove'>('add');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedDate1, setSelectedDate1] = useState(new Date());

  // Désactiver les crédits Highcharts
  useEffect(() => {
    Highcharts.setOptions({ credits: { enabled: false } });
  }, []);

  // Handlers
  const handleToggleFavorite = async () => {
    try {
      const wasAdded = await toggleFavorite(userId);
      setFavoriteAction(wasAdded ? 'add' : 'remove');
      setShowFavoritePopup(true);
    } catch (error) {
      console.error('Erreur favoris:', error);
    }
  };

  const handleExport = async () => {
    const diffInDays = (selectedDate1.getTime() - selectedDate.getTime()) / (1000 * 3600 * 24);

    if (selectedDate > selectedDate1 || diffInDays > 365) {
      setShowWarningModal(true);
      return;
    }

    try {
      await exportToCsv(selectedDate, selectedDate1, post?.data?.libelle_fond || 'export');
      setShowExportModal(false);
    } catch (error) {
      console.error('Erreur export:', error);
    }
  };

  // Configuration du graphique Highcharts
  const chartOptions = {
    chart: {
      type: 'spline',
      style: { fontFamily: 'inherit' },
    },
    title: { text: '' },
    xAxis: {
      type: 'category',
      categories: base100Data.map((item) =>
        selectedPeriod === '1 year'
          ? new Date(item.name).toLocaleString('fr-FR', { month: 'short' })
          : new Date(item.name).toLocaleDateString('fr-FR', { month: 'short', year: '2-digit' })
      ),
      labels: { style: { fontSize: '11px', color: '#6b7280' } },
      lineColor: '#e5e7eb',
      tickColor: '#e5e7eb',
    },
    yAxis: {
      title: { text: '' },
      labels: { style: { fontSize: '11px', color: '#6b7280' } },
      gridLineColor: '#f3f4f6',
    },
    legend: {
      align: 'center',
      verticalAlign: 'bottom',
      itemStyle: { fontSize: '12px', fontWeight: '500', color: '#374151' },
    },
    plotOptions: {
      spline: {
        lineWidth: 2,
        marker: { enabled: false, radius: 3 },
      },
    },
    colors: ['#6366f1', '#f59e0b'],
    series: [
      { name: post?.data?.fundname || 'Fonds', data: base100Data.map((item) => item.y) },
      { name: post?.data?.libelle_indice || 'Indice', data: base100Data.map((item) => item.InRef) },
    ],
  };

  // JSON-LD pour SEO
  const canonicalUrl = `${urlsite}/Opcvm/resumeUSD/${id}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'InvestmentFund',
    name: post?.data?.libelle_fond,
    identifier: id,
    category: post?.data?.categorie_globale,
    offers: {
      '@type': 'Offer',
      price: post?.data?.lastValue,
      priceCurrency: 'USD',
    },
  };

  const slicedPostc = postc?.data?.multipliedValues;

  return (
    <Fragment>
      <Header />
      <Head>
        <title>
          {post?.data?.libelle_fond} USD - OPCVM Afrique - Fundafrique
        </title>
        <meta name="description" content={`Résumé du fonds ${post?.data?.libelle_fond} en USD`} />
        <link rel="canonical" href={canonicalUrl} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>

      <div className="min-h-screen bg-[#f8f9fc]">
        {/* Modal Export */}
        <Modal show={showExportModal} onHide={() => setShowExportModal(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>Sélectionner les dates</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="row">
              <div className="col-6">
                <label>Date de début</label>
                <Calendar
                  onChange={(date: any) => isDateAvailable(date) && setSelectedDate(date)}
                  value={selectedDate}
                  tileDisabled={({ date, view }) => view === 'month' && !isDateAvailable(date)}
                />
              </div>
              <div className="col-6">
                <label>Date de fin</label>
                <Calendar
                  onChange={(date: any) => isDateAvailable(date) && setSelectedDate1(date)}
                  value={selectedDate1}
                  tileDisabled={({ date, view }) => view === 'month' && !isDateAvailable(date)}
                />
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowExportModal(false)}>Annuler</Button>
            <Button variant="primary" onClick={handleExport}>OK</Button>
          </Modal.Footer>
        </Modal>

        {/* Modal Warning */}
        <Modal show={showWarningModal} onHide={() => setShowWarningModal(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>Attention</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            La plage de dates sélectionnée est supérieure à 1 an ou invalide.
          </Modal.Body>
          <Modal.Footer>
            <Button variant="primary" onClick={() => setShowWarningModal(false)}>OK</Button>
          </Modal.Footer>
        </Modal>

        {/* Modal Favoris */}
        <Modal show={showFavoritePopup} onHide={() => setShowFavoritePopup(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>Action</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Fonds {favoriteAction === 'add' ? 'ajouté aux' : 'supprimé des'} favoris !
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="secondary"
              style={{ backgroundColor: '#6366f1', color: 'white', padding: '10px 20px', borderRadius: '5px' }}
              onClick={() => setShowFavoritePopup(false)}
            >
              Fermer
            </Button>
          </Modal.Footer>
        </Modal>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <section className="content">
            <div className="col-md-12 col-12">
              {/* Header avec badge USD */}
              <div className="flex items-center justify-between mb-8">
                <div>
                  <div className="flex items-center gap-3">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                      {post?.data?.libelle_fond}
                    </h1>
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-semibold rounded-full">
                      USD
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-sm text-gray-500">{post?.data?.code_ISIN}</span>
                    <span className="text-gray-300">|</span>
                    <span className="text-sm text-gray-500">{post?.data?.classification || 'OPCVM'}</span>
                    <span className="text-gray-300">|</span>
                    <span className="text-sm text-gray-500">{post?.data?.pays}</span>
                  </div>
                </div>
                {userId && (
                  <button
                    onClick={handleToggleFavorite}
                    className={`px-4 py-2 rounded-xl border text-sm font-medium transition-colors ${
                      isFavorite
                        ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                        : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {isFavorite ? 'Favori' : 'Ajouter aux favoris'}
                  </button>
                )}
              </div>

              {/* Barre de recherche */}
              <div className="bg-white rounded-2xl border border-gray-200 p-4 mb-6 shadow-sm">
                <form className="flex items-center gap-3">
                  <Select
                    className="flex-1"
                    options={fundsOptions}
                    value={selectedFund}
                    onChange={(opt) => setSelectedFund(opt as FundOption)}
                    placeholder="Rechercher un autre fonds..."
                    styles={{
                      control: (base, state) => ({
                        ...base,
                        borderColor: state.isFocused ? '#6366f1' : '#e5e7eb',
                        borderRadius: '12px',
                        padding: '4px 8px',
                        minHeight: '44px',
                      }),
                    }}
                  />
                  <Link
                    href={`/Opcvm/resumeUSD/${selectedFund?.value || ''}`}
                    className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors no-underline"
                  >
                    Voir
                  </Link>
                </form>
              </div>

              {/* Tabs */}
              <FundTabs id={id} activeTab="resumeUSD" />

              {/* Fiche d'identité */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm mb-6">
                <div className="px-6 py-4 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-900">Fiche d&apos;identité</h2>
                    <div className="text-right">
                      <span className="text-sm text-gray-500">Valeur liquidative</span>
                      <div className="text-xl font-bold text-gray-900">
                        {post?.data?.lastValue?.toFixed(2)} USD
                      </div>
                      <span className="text-xs text-gray-400">{post?.data?.lastDate}</span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {[
                      { label: 'Société de gestion', value: post?.data?.societe_gestion, link: `/Fundmanager/${post?.data?.societe_gestion?.replace(/ /g, '-')}` },
                      { label: 'Pays', value: post?.data?.pays },
                      { label: "Type d'investisseur", value: post?.data?.type_investissement },
                      { label: 'Régulateur', value: post?.data?.regulateur },
                      { label: 'Classification', value: post?.data?.categorie_libelle },
                      { label: 'Catégorie globale', value: post?.data?.categorie_globale },
                      { label: 'Indice de référence', value: post?.data?.ID_indice || '-' },
                      { label: 'Benchmark', value: post?.data?.indice_benchmark || '-' },
                      { label: 'Place financière', value: post?.data?.nomdelabourse },
                      { label: 'Devise', value: 'USD (converti)' },
                    ].map((item, idx) => (
                      <div key={idx}>
                        <span className="text-sm text-gray-500">{item.label}</span>
                        <p className="text-sm font-medium text-gray-900 mt-1">
                          {item.link ? (
                            <Link href={item.link} className="text-indigo-600 hover:text-indigo-800 no-underline">
                              {item.value}
                            </Link>
                          ) : (
                            item.value
                          )}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Historique + Performances */}
              <div className="flex flex-col lg:flex-row gap-6 mb-6">
                {/* Graphique */}
                <div className="lg:w-2/3 bg-white rounded-2xl border border-gray-200 shadow-sm">
                  <div className="px-6 py-4 border-b border-gray-100">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div>
                        <h2 className="text-lg font-semibold text-gray-900">Historique (USD)</h2>
                        <p className="text-sm text-gray-500 mt-1">
                          Base 100 du {filteredData[0]?.name} au {filteredData[filteredData.length - 1]?.name}
                        </p>
                      </div>
                      <PeriodSelector selectedPeriod={selectedPeriod} onSelect={setSelectedPeriod} />
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="h-[400px]">
                      <HighchartsReact highcharts={Highcharts} options={chartOptions} />
                    </div>
                  </div>
                </div>

                {/* Performances */}
                <SectionCard title="Performances (USD)" subtitle={`au ${post?.data?.lastDate}`} className="lg:w-1/3">
                  <PerformanceTable
                    rows={[
                      { label: 'Perf. veille', fundValue: post?.data?.performances?.data?.perfVeille, categoryValue: post?.data?.performances?.data?.performancesCategorie?.[0]?.moyenne_perfveille },
                      { label: 'Perf. 4 semaines', fundValue: post?.data?.performances?.data?.perf4Semaines, categoryValue: post?.data?.performances?.data?.performancesCategorie?.[0]?.moyenne_perf4s },
                      { label: 'Perf. 1er janvier', fundValue: post?.data?.performances?.data?.perf1erJanvier, categoryValue: post?.data?.performances?.data?.performancesCategorie?.[0]?.moyenne_ytd },
                      { label: 'Perf. 1 an', fundValue: post?.data?.performances?.data?.perf1An, categoryValue: post?.data?.performances?.data?.performancesCategorie?.[0]?.moyenne_perf1an },
                      { label: 'Perf. 3 ans', fundValue: post?.data?.performances?.data?.perf3Ans, categoryValue: post?.data?.performances?.data?.performancesCategorie?.[0]?.moyenne_perf3ans },
                      { label: 'Perf. 5 ans', fundValue: post?.data?.performances?.data?.perf5Ans, categoryValue: post?.data?.performances?.data?.performancesCategorie?.[0]?.moyenne_perf5ans },
                    ]}
                  />

                  {/* Perf annuelles */}
                  <div className="pt-3 mt-3 border-t border-gray-200">
                    <span className="text-xs font-semibold text-gray-900 mb-2 block">Perf. annuelles</span>
                    <PerformanceTable
                      rows={[
                        ...(new Date().getFullYear() === post?.data?.performances?.data?.adaptValues1?.[0]?.[0]
                          ? [{ label: `Perf. ${post?.data?.performances?.data?.adaptValues1?.[0]?.[0]}`, fundValue: post?.data?.performances?.data?.adaptValues1?.[0]?.[2], categoryValue: slicedPostc?.[0]?.[1] }]
                          : []),
                        { label: `Perf. ${post?.data?.performances?.data?.adaptValues1?.[1]?.[0]}`, fundValue: post?.data?.performances?.data?.adaptValues1?.[1]?.[2], categoryValue: slicedPostc?.[1]?.[1] },
                        { label: `Perf. ${post?.data?.performances?.data?.adaptValues1?.[1]?.[0] - 1}`, fundValue: post?.data?.performances?.data?.adaptValues1?.[2]?.[2], categoryValue: slicedPostc?.[2]?.[1] },
                      ]}
                    />
                  </div>

                  {/* Données 3 ans */}
                  <div className="pt-3 mt-3 border-t border-gray-200">
                    <span className="text-xs font-semibold text-gray-900 mb-2 block">
                      Données 3 ans à fin {post?.data?.lastdatepreviousmonth ? new Date(post?.data?.lastdatepreviousmonth).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }) : ''}
                    </span>
                    <PerformanceTable
                      rows={[
                        { label: 'Perf. annualisée', fundValue: post?.data?.ratios3a?.data?.perfAnnualisee, categoryValue: post?.data?.performances?.data?.performancesCategorie?.[0]?.moyenne_perfannu3an },
                        { label: 'Volatilité', fundValue: post?.data?.ratios3a?.data?.volatility, categoryValue: post?.data?.performances?.data?.performancesCategorie?.[0]?.moyenne_volatility3an },
                        { label: 'Sharpe', fundValue: post?.data?.ratios3a?.data?.ratioSharpe, categoryValue: post?.data?.performances?.data?.performancesCategorie?.[0]?.moyenne_ratiosharpe3an },
                      ]}
                    />
                  </div>

                  {/* SRRI */}
                  <div className="pt-3 mt-3 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-gray-900">SRRI</span>
                      <SRRIIndicator volatility={parseFloat(post?.data?.ratios3a?.data?.volatility)} />
                    </div>
                  </div>
                </SectionCard>
              </div>

              {/* Classements */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <SectionCard title={`Classement au ${post?.data?.lastDate}`} subtitle={post?.data?.categorie_national}>
                  <ClassementTable
                    rows={[
                      { label: '3 mois', rank: classement?.data?.classementType1?.rank3Mois, total: classement?.data?.classementType1?.rank3Moistotal },
                      { label: '6 mois', rank: classement?.data?.classementType1?.rank6Mois, total: classement?.data?.classementType1?.rank6Moistotal },
                      { label: 'YTD', rank: classement?.data?.classementType1?.rank1erJanvier, total: classement?.data?.classementType1?.rank1erJanviertotal },
                      { label: '1 an', rank: classement?.data?.classementType1?.rank1An, total: classement?.data?.classementType1?.rank1Antotal },
                      { label: '3 ans', rank: classement?.data?.classementType1?.rank3Ans, total: classement?.data?.classementType1?.rank3Anstotal },
                      { label: '5 ans', rank: classement?.data?.classementType1?.rank5Ans, total: classement?.data?.classementType1?.rank5Anstotal },
                    ]}
                  />
                </SectionCard>

                <SectionCard
                  title={`Classement à fin ${post?.data?.lastdatepreviousmonth ? new Date(post?.data?.lastdatepreviousmonth).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }) : ''}`}
                  subtitle={post?.data?.categorie_national}
                >
                  <ClassementTable
                    rows={[
                      { label: '3 mois', rank: classement?.data?.classementType1?.rank3Moism, total: classement?.data?.classementType1?.rank3Moistotalm },
                      { label: '6 mois', rank: classement?.data?.classementType1?.rank6Moism, total: classement?.data?.classementType1?.rank6Moistotalm },
                      { label: 'YTD', rank: classement?.data?.classementType1?.rank1erJanvierm, total: classement?.data?.classementType1?.rank1erJanviertotalm },
                      { label: '1 an', rank: classement?.data?.classementType1?.rank1Anm, total: classement?.data?.classementType1?.rank1Antotalm },
                      { label: '3 ans', rank: classement?.data?.classementType1?.rank3Ansm, total: classement?.data?.classementType1?.rank3Anstotalm },
                      { label: '5 ans', rank: classement?.data?.classementType1?.rank5Ansm, total: classement?.data?.classementType1?.rank5Anstotalm },
                    ]}
                  />
                </SectionCard>

                <SectionCard
                  title={`Classement à fin ${post?.data?.lastdatepreviousmonth ? new Date(post?.data?.lastdatepreviousmonth).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }) : ''}`}
                  subtitle={`${post?.data?.categorie_globale} Afrique`}
                >
                  <ClassementTable
                    rows={[
                      { label: '3 mois', rank: classement?.data?.classementType2?.rank3Moism, total: classement?.data?.classementType2?.rank3Moistotalm },
                      { label: '6 mois', rank: classement?.data?.classementType2?.rank6Moism, total: classement?.data?.classementType2?.rank6Moistotalm },
                      { label: 'YTD', rank: classement?.data?.classementType2?.rank1erJanvierm, total: classement?.data?.classementType2?.rank1erJanviertotalm },
                      { label: '1 an', rank: classement?.data?.classementType2?.rank1Anm, total: classement?.data?.classementType2?.rank1Antotalm },
                      { label: '3 ans', rank: classement?.data?.classementType2?.rank3Ansm, total: classement?.data?.classementType2?.rank3Anstotalm },
                      { label: '5 ans', rank: classement?.data?.classementType2?.rank5Ansm, total: classement?.data?.classementType2?.rank5Anstotalm },
                    ]}
                  />
                </SectionCard>
              </div>

              {/* Indicateurs */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <SectionCard
                  title="Indicateurs de risque"
                  subtitle={`Fin ${post?.data?.lastdatepreviousmonth ? new Date(post?.data?.lastdatepreviousmonth).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }) : ''}`}
                >
                  <IndicatorsList
                    items={[
                      { label: 'Volatilité', value: post?.data?.ratios3a?.data?.volatility, suffix: '%', rank: classement?.data?.classementType1?.rankvolatilite, total: classement?.data?.classementType1?.rankvolatilitetotal },
                      { label: 'Perte max', value: post?.data?.ratios3a?.data?.maxDrawdown, suffix: '%', rank: classement?.data?.classementType1?.rankpertemax, total: classement?.data?.classementType1?.rankpertemaxtotal },
                      { label: 'DSR', value: post?.data?.ratios3a?.data?.dsr, suffix: '%', rank: classement?.data?.classementType1?.rankdsr, total: classement?.data?.classementType1?.rankdsrtotal },
                      { label: 'Beta baissier', value: post?.data?.ratios3a?.data?.betaBaiss, suffix: '', rank: classement?.data?.classementType1?.rankbetabaissier, total: classement?.data?.classementType1?.rankbetabaissiertotal },
                      { label: 'VAR 95', value: post?.data?.ratios3a?.data?.VAR95, suffix: '%', rank: classement?.data?.classementType1?.rankvar95, total: classement?.data?.classementType1?.rankvar95total },
                    ]}
                  />
                </SectionCard>

                <SectionCard
                  title="L'oeil de l'expert"
                  subtitle={`Fin ${post?.data?.lastdatepreviousmonth ? new Date(post?.data?.lastdatepreviousmonth).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }) : ''}`}
                >
                  <IndicatorsList
                    items={[
                      { label: 'Sharpe', value: post?.data?.ratios3a?.data?.ratioSharpe, suffix: '', rank: classement?.data?.classementType1?.ranksharpe, total: classement?.data?.classementType1?.ranksharpetotal },
                      { label: 'Ratio Info', value: post?.data?.ratios3a?.data?.info, suffix: '', rank: classement?.data?.classementType1?.rankinfo, total: classement?.data?.classementType1?.rankinfototal },
                      { label: 'Sortino', value: post?.data?.ratios3a?.data?.sortino, suffix: '', rank: classement?.data?.classementType1?.ranksortino, total: classement?.data?.classementType1?.ranksortinototal },
                      { label: 'Omega', value: post?.data?.ratios3a?.data?.omega, suffix: '', rank: classement?.data?.classementType1?.rankomega, total: classement?.data?.classementType1?.rankomegatotal },
                      { label: 'Calmar', value: post?.data?.ratios3a?.data?.calmar, suffix: '%', rank: classement?.data?.classementType1?.rankcalamar, total: classement?.data?.classementType1?.rankcalamartotal },
                    ]}
                  />
                </SectionCard>

                <SectionCard title="Caractéristiques générales" subtitle="Informations du fonds">
                  <IndicatorsList
                    showRating={false}
                    items={[
                      { label: 'Structure juridique', value: post?.data?.structure_fond },
                      { label: 'Affectation dividendes', value: post?.data?.affectation },
                      { label: 'Type investissement', value: post?.data?.type_investissement },
                      { label: 'Périodicité', value: post?.data?.periodicite },
                      { label: 'Frais souscription', value: isNaN(post?.data?.frais_souscription) ? '-' : (post?.data?.frais_souscription * 100).toFixed(2) + '%' },
                      { label: 'Frais rachat', value: isNaN(post?.data?.frais_rachat) ? '-' : (post?.data?.frais_rachat * 100).toFixed(2) + '%' },
                      { label: 'Frais gestion', value: isNaN(post?.data?.frais_gestion) ? '-' : (post?.data?.frais_gestion * 100).toFixed(2) + '%' },
                      { label: 'Min. investissement', value: post?.data?.minimum_investissement },
                    ]}
                  />
                </SectionCard>
              </div>

              {/* Pré-sélection quantitative */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm mb-6">
                <div className="px-6 py-4 border-b border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-900">Pré-sélection quantitative</h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Fin {post?.data?.lastdatepreviousmonth ? new Date(post?.data?.lastdatepreviousmonth).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }) : ''}
                  </p>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-6 gap-2 mb-3 pb-3 border-b border-gray-200">
                    <div className="text-xs font-semibold text-gray-600 col-span-1">Nom du fonds</div>
                    <div className="text-xs font-semibold text-gray-600 text-center">Perf. Annu</div>
                    <div className="text-xs font-semibold text-gray-600 text-center">Perf. 1 an</div>
                    <div className="text-xs font-semibold text-gray-600 text-center">Perf. 3 ans</div>
                    <div className="text-xs font-semibold text-gray-600 text-center">Perf. YTD</div>
                    <div className="text-xs font-semibold text-gray-600 text-center">Vol. 3 ans</div>
                  </div>
                  <BestFundsTable funds={post?.data?.meilleursFonds || []} />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Fragment>
  );
}