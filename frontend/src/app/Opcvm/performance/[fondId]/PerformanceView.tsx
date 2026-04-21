'use client';

import Link from 'next/link';
import React, { Fragment, useState } from 'react';
import Select from 'react-select';
import Header from '../../../Header';
import { urlsite } from '@/app/constants';
import { Modal, Button } from 'react-bootstrap';
import Head from 'next/head';
import 'bootstrap/dist/css/bootstrap.min.css';
import { usePerformanceData, useAuth } from '@/lib/hooks';
import {
  SectionCard,
  GlissantesTable,
  CalendairesTable,
  RatiosTable,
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
function FundTabs({ id, activeTab = 'performance' }: { id: number; activeTab?: string }) {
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

// Composant pour le switch Glissantes/Calendaires
function TableSwitch({
  activeTable,
  onToggle,
}: {
  activeTable: 'glissantes' | 'calendaires';
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center gap-3">
      <button
        onClick={onToggle}
        className={`px-4 py-2 rounded-l-xl text-sm font-medium transition-all ${
          activeTable === 'glissantes'
            ? 'bg-indigo-600 text-white'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        }`}
      >
        Glissantes
      </button>
      <button
        onClick={onToggle}
        className={`px-4 py-2 rounded-r-xl text-sm font-medium transition-all -ml-3 ${
          activeTable === 'calendaires'
            ? 'bg-indigo-600 text-white'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        }`}
      >
        Calendaires
      </button>
    </div>
  );
}

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export default function PerformanceView(props: PageProps) {
  const id = props.params.fondId;

  // Hooks personnalisés
  const { userId } = useAuth();
  const {
    post,
    posti,
    postc,
    fundsOptions,
    performances,
    performancesIndices,
    selectedDevise,
    isFavorite,
    activeTable,
    handleDeviseChange,
    toggleFavorite,
    toggleTable,
  } = usePerformanceData(id);

  // États locaux
  const [selectedFund, setSelectedFund] = useState<FundOption | null>(null);
  const [showFavoritePopup, setShowFavoritePopup] = useState(false);
  const [favoriteAction, setFavoriteAction] = useState<'add' | 'remove'>('add');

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

  // JSON-LD pour SEO
  const canonicalUrl = `${urlsite}/Opcvm/performance/${id}`;

  return (
    <Fragment>
      <Header />
      <Head>
        <title>{post?.data?.libelle_fond} - Performances - Fundafrique</title>
        <meta name="description" content={`Performances du fonds ${post?.data?.libelle_fond}`} />
        <link rel="canonical" href={canonicalUrl} />
      </Head>

      <div className="min-h-screen bg-[#f8f9fc]">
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
                    href={`/Opcvm/performance/${selectedFund?.value || ''}`}
                    className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors no-underline"
                  >
                    Voir
                  </Link>
                </form>
              </div>

              {/* Tabs */}
              <FundTabs id={id} activeTab="performance" />

              {/* Sélecteur de devise */}
              <div className="flex justify-end mb-6">
                <DeviseSelector selectedDevise={selectedDevise} onChange={handleDeviseChange} />
              </div>

              {/* Historique des performances */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm mb-6">
                <div className="px-6 py-4 border-b border-gray-100">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-semibold text-gray-900">Historique des performances</h2>
                      <p className="text-sm text-gray-500 mt-1">
                        Performances cumulées et calendaires
                      </p>
                    </div>
                    <TableSwitch activeTable={activeTable} onToggle={toggleTable} />
                  </div>
                </div>
                <div className="p-6">
                  {activeTable === 'glissantes' ? (
                    <GlissantesTable post={post} posti={posti} />
                  ) : (
                    <CalendairesTable
                      post={post}
                      postc={postc}
                      performances={performances}
                      performancesIndices={performancesIndices}
                    />
                  )}
                </div>
              </div>

              {/* Ratios */}
              <SectionCard
                title="Ratios"
                subtitle={`Performance et Ratios au ${post?.data?.lastdatepreviousmonth}`}
              >
                <RatiosTable post={post} posti={posti} title="Ratios" />
              </SectionCard>
            </div>
          </section>
        </div>
      </div>
    </Fragment>
  );
}
