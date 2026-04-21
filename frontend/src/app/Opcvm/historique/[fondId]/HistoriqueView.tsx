'use client';

import Link from 'next/link';
import React, { Fragment, useEffect, useState } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import Select from 'react-select';
import Header from '../../../Header';
import { urlsite } from '@/app/constants';
import { Modal, Button } from 'react-bootstrap';
import Head from 'next/head';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useHistoriqueData, useAuth } from '@/lib/hooks';
import { SectionCard, PerformanceHistoryTable } from '@/components/molecules';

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
function FundTabs({ id, activeTab = 'historique' }: { id: number; activeTab?: string }) {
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

// Composant pour le sélecteur de devise
function DeviseSelector({
  selectedDevise,
  onChange,
}: {
  selectedDevise: string;
  onChange: (devise: string) => void;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium text-gray-700">Devise :</span>
      <select
        className="px-4 py-2 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        value={selectedDevise}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Devise Locale</option>
        <option value="EUR">EUR</option>
        <option value="USD">USD</option>
      </select>
    </div>
  );
}

// Composant pour afficher les informations textuelles du fonds
function FundInfoCard({ title, content }: { title: string; content: string | null }) {
  if (!content || content === 'N/A') return null;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">{title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed">{content}</p>
    </div>
  );
}

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export default function HistoriqueView(props: PageProps) {
  const id = props.params.fondId;

  // Hooks personnalisés
  const { userId } = useAuth();
  const {
    post,
    fundsOptions,
    filteredData,
    base100Data,
    performances,
    performancesIndices,
    selectedPeriod,
    setSelectedPeriod,
    selectedDevise,
    isFavorite,
    handleDeviseChange,
    toggleFavorite,
  } = useHistoriqueData(id);

  // États locaux
  const [selectedFund, setSelectedFund] = useState<FundOption | null>(null);
  const [showFavoritePopup, setShowFavoritePopup] = useState(false);
  const [favoriteAction, setFavoriteAction] = useState<'add' | 'remove'>('add');

  // Désactiver les crédits Highcharts
  useEffect(() => {
    Highcharts.setOptions({ credits: { enabled: false } });
  }, []);

  // Handler pour toggle favori
  const handleToggleFavorite = async () => {
    try {
      const wasAdded = await toggleFavorite(userId);
      setFavoriteAction(wasAdded ? 'add' : 'remove');
      setShowFavoritePopup(true);
    } catch (error) {
      console.error('Erreur favoris:', error);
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
  const canonicalUrl = `${urlsite}/Opcvm/historique/${id}`;

  return (
    <Fragment>
      <Header />
      <Head>
        <title>{post?.data?.libelle_fond} - Historique - Fundafrique</title>
        <meta name="description" content={`Historique du fonds ${post?.data?.libelle_fond}`} />
        <link rel="canonical" href={canonicalUrl} />
      </Head>

      <div className="min-h-screen bg-[#f8f9fc]">
        {/* Modal Favoris */}
        <Modal show={showFavoritePopup} onHide={() => setShowFavoritePopup(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>Action dsdf</Modal.Title>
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
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                    {post?.data?.libelle_fond}
                  </h1>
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
                    href={`/Opcvm/historique/${selectedFund?.value || ''}`}
                    className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors no-underline"
                  >
                    Voir
                  </Link>
                </form>
              </div>

              {/* Tabs */}
              <FundTabs id={id} activeTab="historique" />

              {/* Sélecteur de devise */}
              <div className="flex justify-end mb-6">
                <DeviseSelector selectedDevise={selectedDevise} onChange={handleDeviseChange} />
              </div>

              {/* Informations du fonds */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <FundInfoCard
                  title="Type d'investissement"
                  content={post?.data?.type_investissement}
                />
                <FundInfoCard
                  title="Philosophie du fonds"
                  content={post?.data?.philosophie_fond}
                />
                <FundInfoCard
                  title="Stratégie d'investissement"
                  content={post?.data?.strategie_politique_invest}
                />
              </div>

              {/* Graphique historique */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm mb-6">
                <div className="px-6 py-4 border-b border-gray-100">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-semibold text-gray-900">Historique</h2>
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

              {/* Tableau des performances historiques */}
              <SectionCard
                title="Historique des performances"
                subtitle="Performances mensuelles et annuelles"
              >
                <PerformanceHistoryTable
                  performances={performances}
                  performancesIndices={performancesIndices}
                />
              </SectionCard>
            </div>
          </section>
        </div>
      </div>
    </Fragment>
  );
}