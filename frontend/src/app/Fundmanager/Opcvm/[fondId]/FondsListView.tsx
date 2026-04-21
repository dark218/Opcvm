'use client';

import React, { Fragment, useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import Select from 'react-select';
import Header from '../../../Header';
import { urlconstant } from '@/app/constants';
import Swal from 'sweetalert2';

// Types
interface FundItem {
  id: number;
  fundData: {
    id: number;
    nom_fond: string;
    categorie_globale: string;
    dev_libelle: string;
    categorie_national: string;
    datejour: string;
    datemoispre: string;
    societe_gestion: string;
    structure_fond: string;
    code_ISIN: string;
    minimum_investissement: string;
    frais_gestion: number;
    frais_souscription: number;
    frais_rachat: number;
  };
  performanceData: {
    ytd: string;
    perf1an: string;
    perf3ans: string;
    perf5ans: string;
    perf4s: string;
    perf3m: string;
    perf6m: string;
    perfannu1an: string;
    perfannu3an: string;
    perfannu5an: string;
    volatility1an: string;
    volatility3an: string;
    volatility5an: string;
    ratiosharpe1an: string;
    ratiosharpe3an: string;
    ratiosharpe5an: string;
    pertemax1an: string;
    pertemax3an: string;
    pertemax5an: string;
    sortino1an: string;
    sortino3an: string;
    sortino5an: string;
    info1an: string;
    info3an: string;
    info5an: string;
  };
}

interface FundsResponse {
  code: number;
  data: {
    funds: FundItem[];
  };
}

interface SelectOption {
  value: string;
  label: string;
}

interface PageProps {
  params: {
    fondId: string;
  };
}

interface SortConfig {
  key: string;
  direction: 'asc' | 'desc';
}

// Options catégories
const CATEGORY_OPTIONS: SelectOption[] = [
  { value: 'Obligations', label: 'Obligations' },
  { value: 'Actions', label: 'Actions' },
  { value: 'Diversifié', label: 'Diversifié' },
  { value: 'Monétaire', label: 'Monétaire' },
  { value: 'ETF', label: 'ETF' },
  { value: 'Infrastructure', label: 'Infrastructure' },
  { value: 'Immobilier', label: 'Immobilier' },
  { value: 'Private equity', label: 'Private equity' },
  { value: 'Alternatif', label: 'Alternatif' },
  { value: 'Autres', label: 'Autres' },
];

// Configuration des onglets
const TABS = [
  { key: 'tabAccueil', label: 'Accueil' },
  { key: 'tabPerfCT', label: 'Perf CT' },
  { key: 'tabPerfMTLT', label: 'Perf MT/LT' },
  { key: 'tabPerfRatios1a', label: 'Ratios 1A' },
  { key: 'tabPerfRatios3a', label: 'Ratios 3A' },
  { key: 'tabPerfRatios5a', label: 'Ratios 5A' },
  { key: 'tabFrais', label: 'Frais' },
  { key: 'tabGestion', label: 'Gestion' },
];

// Configuration des colonnes par onglet
const TAB_COLUMNS: Record<string, { label: string; key: string; isPerf?: boolean; isFundData?: boolean }[]> = {
  tabAccueil: [
    { label: 'Nom du fonds', key: 'nom_fond', isFundData: true },
    { label: 'Catégorie', key: 'categorie_globale', isFundData: true },
    { label: 'Devise', key: 'dev_libelle', isFundData: true },
    { label: 'Cat. nationale', key: 'categorie_national', isFundData: true },
    { label: 'YTD', key: 'ytd', isPerf: true },
    { label: 'Perf 1A', key: 'perf1an', isPerf: true },
    { label: 'Perf 3A', key: 'perf3ans', isPerf: true },
    { label: 'Date', key: 'datejour', isFundData: true },
  ],
  tabPerfCT: [
    { label: 'Nom du fonds', key: 'nom_fond', isFundData: true },
    { label: 'Catégorie', key: 'categorie_globale', isFundData: true },
    { label: 'Devise', key: 'dev_libelle', isFundData: true },
    { label: 'YTD', key: 'ytd', isPerf: true },
    { label: 'Perf 4S', key: 'perf4s', isPerf: true },
    { label: 'Perf 3M', key: 'perf3m', isPerf: true },
    { label: 'Perf 6M', key: 'perf6m', isPerf: true },
    { label: 'Date', key: 'datejour', isFundData: true },
  ],
  tabPerfMTLT: [
    { label: 'Nom du fonds', key: 'nom_fond', isFundData: true },
    { label: 'Devise', key: 'dev_libelle', isFundData: true },
    { label: 'Perf 1A', key: 'perf1an', isPerf: true },
    { label: 'Perf 3A', key: 'perf3ans', isPerf: true },
    { label: 'Perf 5A', key: 'perf5ans', isPerf: true },
    { label: 'Date', key: 'datejour', isFundData: true },
  ],
  tabPerfRatios1a: [
    { label: 'Nom du fonds', key: 'nom_fond', isFundData: true },
    { label: 'Perf annualisée', key: 'perfannu1an', isPerf: true },
    { label: 'Volatilité', key: 'volatility1an', isPerf: true },
    { label: 'Sharpe', key: 'ratiosharpe1an', isPerf: true },
    { label: 'Perte Max', key: 'pertemax1an', isPerf: true },
    { label: 'Sortino', key: 'sortino1an', isPerf: true },
    { label: 'Ratio Info', key: 'info1an', isPerf: true },
    { label: 'Date', key: 'datemoispre', isFundData: true },
  ],
  tabPerfRatios3a: [
    { label: 'Nom du fonds', key: 'nom_fond', isFundData: true },
    { label: 'Perf annualisée', key: 'perfannu3an', isPerf: true },
    { label: 'Volatilité', key: 'volatility3an', isPerf: true },
    { label: 'Sharpe', key: 'ratiosharpe3an', isPerf: true },
    { label: 'Perte Max', key: 'pertemax3an', isPerf: true },
    { label: 'Sortino', key: 'sortino3an', isPerf: true },
    { label: 'Ratio Info', key: 'info3an', isPerf: true },
    { label: 'Date', key: 'datemoispre', isFundData: true },
  ],
  tabPerfRatios5a: [
    { label: 'Nom du fonds', key: 'nom_fond', isFundData: true },
    { label: 'Perf annualisée', key: 'perfannu5an', isPerf: true },
    { label: 'Volatilité', key: 'volatility5an', isPerf: true },
    { label: 'Sharpe', key: 'ratiosharpe5an', isPerf: true },
    { label: 'Perte Max', key: 'pertemax5an', isPerf: true },
    { label: 'Sortino', key: 'sortino5an', isPerf: true },
    { label: 'Ratio Info', key: 'info5an', isPerf: true },
    { label: 'Date', key: 'datemoispre', isFundData: true },
  ],
  tabFrais: [
    { label: 'Nom du fonds', key: 'nom_fond', isFundData: true },
    { label: 'Invest min', key: 'minimum_investissement', isFundData: true },
    { label: 'Gestion', key: 'frais_gestion', isFundData: true },
    { label: 'Souscription', key: 'frais_souscription', isFundData: true },
    { label: 'Rachat', key: 'frais_rachat', isFundData: true },
  ],
  tabGestion: [
    { label: 'Nom du fonds', key: 'nom_fond', isFundData: true },
    { label: 'Société de gestion', key: 'societe_gestion', isFundData: true },
    { label: 'Type', key: 'structure_fond', isFundData: true },
    { label: 'Cat. nationale', key: 'categorie_national', isFundData: true },
    { label: 'Code ISIN', key: 'code_ISIN', isFundData: true },
  ],
};

// Composant Tabs de navigation société
function SocieteTabs({ id, activeTab = 'opcvm' }: { id: string; activeTab?: string }) {
  const tabs = [
    { key: 'fiche', label: 'Fiche récapitulative', href: `/Fundmanager/${id}` },
    { key: 'opcvm', label: 'Liste des fonds', href: `/Fundmanager/Opcvm/${id}` },
    { key: 'statistique', label: 'Graphiques de synthèse', href: `/Fundmanager/statistique/${id}` },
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

// Composant pour formater les performances
function PerformanceCell({ value, showPercent = true }: { value: string | undefined; showPercent?: boolean }) {
  const numValue = parseFloat(value || '');
  const isValid = !isNaN(numValue) && value !== '-' && value !== '';

  if (!isValid) {
    return <span className="text-gray-400">-</span>;
  }

  const colorClass = numValue < 0 ? 'text-red-600' : 'text-green-600';
  const displayValue = showPercent ? `${numValue.toFixed(2)} %` : numValue.toFixed(2);

  return <span className={colorClass}>{displayValue}</span>;
}

// Composant Pagination
function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  return (
    <div className="flex items-center justify-center gap-4 mt-6">
      {currentPage > 1 && (
        <button
          onClick={() => onPageChange(currentPage - 1)}
          className="px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors font-medium"
        >
          Page précédente
        </button>
      )}

      <span className="text-gray-600 font-medium">
        {currentPage} / {totalPages}
      </span>

      {currentPage < totalPages && (
        <button
          onClick={() => onPageChange(currentPage + 1)}
          className="px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors font-medium"
        >
          Page suivante
        </button>
      )}
    </div>
  );
}

export default function FondsListView({ params }: PageProps) {
  const societeName = params.fondId.replace(/-/g, ' ');

  // États principaux
  const [funds, setFunds] = useState<FundsResponse | null>(null);
  const [societeName_, setSocieteName] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  // Options des filtres
  const [fundsOptions, setFundsOptions] = useState<SelectOption[]>([]);
  const [selectedFunds, setSelectedFunds] = useState<SelectOption[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<SelectOption | null>(null);

  // Onglet actif et pagination
  const [activeDataTab, setActiveDataTab] = useState('tabAccueil');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [totalPages, setTotalPages] = useState(1);

  // Tri
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: '', direction: 'asc' });

  // Sélection des lignes
  const [selectedRows, setSelectedRows] = useState<number[]>([]);

  // Chargement initial
  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      Swal.fire({
        title: 'Veuillez patienter',
        html: 'Chargement des résultats en cours...',
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading(),
      });

      try {
        // Récupérer les infos de la société
        const societeRes = await fetch(`${urlconstant}/api/getSocietebyidfisrt/${societeName}`);
        const societeData = await societeRes.json();
        setSocieteName(societeData?.data?.societe?.nom || societeName);

        // Récupérer les fonds pour le filtre
        const fundsRes = await fetch(`${urlconstant}/api/getfondbysociete/${societeName}`);
        const fundsData = await fundsRes.json();
        const mappedOptions = fundsData?.data?.funds?.map((f: any) => ({
          value: f.id,
          label: f.test,
        })) || [];
        setFundsOptions(mappedOptions);

        // Récupérer la liste des produits
        const listRes = await fetch(`${urlconstant}/api/listeproduitsociete/${societeName}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        });
        const listData = await listRes.json();

        Swal.close();

        if (listData?.code === 200 && listData.data.funds.length > 0) {
          setFunds(listData);
          setTotalPages(Math.ceil(listData.data.funds.length / itemsPerPage));
        }
      } catch (err) {
        console.error('Erreur:', err);
        setError('Erreur lors du chargement des données');
        Swal.close();
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, [societeName, itemsPerPage]);

  // Fonction de recherche
  const handleSearch = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    Swal.fire({
      title: 'Veuillez patienter',
      html: 'Chargement des résultats en cours...',
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading(),
    });

    try {
      const selectedValues = selectedFunds.map((opt) => opt.value).join(',');
      const categoryValue = selectedCategory?.value || '';

      const res = await fetch(
        `${urlconstant}/api/listeproduitsociete/${societeName}?query=${selectedValues}&selectedcategorie=${categoryValue}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        }
      );
      const data = await res.json();

      Swal.close();

      if (data?.code === 200 && data.data.funds.length > 0) {
        setFunds(data);
        setTotalPages(Math.ceil(data.data.funds.length / itemsPerPage));
        setCurrentPage(1);
      } else {
        setError("Aucun résultat trouvé. Réessayez avec d'autres critères.");
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Aucun fonds trouvé.',
        });
      }
    } catch (err) {
      Swal.close();
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: "Erreur lors de l'appel à l'API.",
      });
    } finally {
      setIsLoading(false);
    }
  }, [selectedFunds, selectedCategory, societeName, itemsPerPage]);

  // Fonction de tri
  const handleSort = useCallback((key: string) => {
    const direction = sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc';
    setSortConfig({ key, direction });

    if (funds?.data?.funds) {
      const fundDataKeys = ['nom_fond', 'categorie_globale', 'dev_libelle', 'categorie_national', 'datejour', 'datemoispre', 'societe_gestion', 'structure_fond', 'code_ISIN'];

      const sorted = [...funds.data.funds].sort((a, b) => {
        if (fundDataKeys.includes(key)) {
          const aVal = a.fundData?.[key as keyof typeof a.fundData] || '';
          const bVal = b.fundData?.[key as keyof typeof b.fundData] || '';
          if (aVal < bVal) return direction === 'asc' ? -1 : 1;
          if (aVal > bVal) return direction === 'asc' ? 1 : -1;
          return 0;
        } else {
          const aVal = parseFloat(a.performanceData?.[key as keyof typeof a.performanceData] || '');
          const bVal = parseFloat(b.performanceData?.[key as keyof typeof b.performanceData] || '');
          if (isNaN(aVal) || isNaN(bVal)) return 0;
          return direction === 'asc' ? aVal - bVal : bVal - aVal;
        }
      });

      setFunds({ ...funds, data: { funds: sorted } });
    }
  }, [funds, sortConfig]);

  // Gestion checkbox
  const handleCheckboxChange = useCallback((id: number) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  }, []);

  // Items paginés
  const paginatedFunds = funds?.data?.funds?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  ) || [];

  // Rendu d'une cellule selon le type
  const renderCell = useCallback((item: FundItem, column: { key: string; isPerf?: boolean; isFundData?: boolean }) => {
    if (column.key === 'nom_fond') {
      return (
        <Link
          href={`/Opcvm/${item.fundData?.id}`}
          className="text-indigo-600 hover:text-indigo-800 font-medium no-underline"
        >
          {item.fundData?.nom_fond || '-'}
        </Link>
      );
    }

    if (column.isPerf) {
      const value = item.performanceData?.[column.key as keyof typeof item.performanceData];

      // Cas spéciaux pour volatilité (pas de couleur)
      if (column.key.includes('volatility')) {
        const numVal = parseFloat(value || '');
        return isNaN(numVal) ? '-' : `${numVal.toFixed(2)} %`;
      }

      // Cas pour sharpe, sortino, info (pas de %)
      if (column.key.includes('ratiosharpe') || column.key.includes('sortino') || column.key.includes('info')) {
        const numVal = parseFloat(value || '');
        if (isNaN(numVal)) return '-';
        const colorClass = numVal < 0 ? 'text-red-600' : numVal > 1 ? 'text-green-600' : '';
        return <span className={colorClass}>{numVal.toFixed(2)}</span>;
      }

      // Cas pour perte max (valeur spéciale si 0)
      if (column.key.includes('pertemax')) {
        const numVal = parseFloat(value || '');
        if (isNaN(numVal) || numVal === 0) return '-';
        const colorClass = numVal < 0 ? 'text-red-600' : 'text-green-600';
        return <span className={colorClass}>{numVal.toFixed(2)} %</span>;
      }

      return <PerformanceCell value={value} />;
    }

    if (column.isFundData) {
      const value = item.fundData?.[column.key as keyof typeof item.fundData];

      // Cas spéciaux pour les frais
      if (column.key === 'frais_gestion' || column.key === 'frais_souscription' || column.key === 'frais_rachat') {
        const numVal = typeof value === 'number' ? value : parseFloat(value as string || '');
        return isNaN(numVal) ? '-' : `${(numVal * 100).toFixed(2)} %`;
      }

      return value || '-';
    }

    return '-';
  }, []);

  return (
    <Fragment>
      <Header />

      <main className="min-h-screen bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              {societeName_ || societeName}
            </h1>
            <p className="text-gray-500 mt-1">
              Société de gestion | Liste des fonds
            </p>
          </div>

          {/* Tabs navigation société */}
          <SocieteTabs id={params.fondId} activeTab="opcvm" />

          {/* Card principale */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
            {/* Filtres */}
            <form onSubmit={handleSearch} className="mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fonds (Nom/ISIN)
                  </label>
                  <Select
                    options={fundsOptions}
                    isMulti
                    isSearchable
                    value={selectedFunds}
                    onChange={(val) => setSelectedFunds(val as SelectOption[])}
                    placeholder="Sélectionner des fonds..."
                    className="react-select-container"
                    classNamePrefix="react-select"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Catégorie
                  </label>
                  <Select
                    options={CATEGORY_OPTIONS}
                    isSearchable
                    isClearable
                    value={selectedCategory}
                    onChange={(val) => setSelectedCategory(val)}
                    placeholder="Sélectionner une catégorie..."
                    className="react-select-container"
                    classNamePrefix="react-select"
                  />
                </div>
              </div>
              <div className="flex justify-center">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl transition-colors font-semibold"
                >
                  {isLoading ? 'Recherche...' : 'Rechercher'}
                </button>
              </div>
            </form>

            {/* Message d'erreur */}
            {error && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-center">
                {error}
              </div>
            )}

            {/* Onglets de données */}
            <div className="flex flex-wrap gap-2 justify-center mb-4">
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => {
                    setActiveDataTab(tab.key);
                    setCurrentPage(1);
                  }}
                  className={`px-4 py-2 rounded-xl font-medium transition-colors ${
                    activeDataTab === tab.key
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Contrôles */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2">
                <label className="text-sm text-gray-600">Lignes par page:</label>
                <select
                  value={itemsPerPage}
                  onChange={(e) => {
                    setItemsPerPage(parseInt(e.target.value, 10));
                    setCurrentPage(1);
                    if (funds) {
                      setTotalPages(Math.ceil(funds.data.funds.length / parseInt(e.target.value, 10)));
                    }
                  }}
                  className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                  <option value={100}>100</option>
                </select>
              </div>
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors">
                Exporter
              </button>
            </div>

            {/* Tableau */}
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-center w-12">
                      <input
                        type="checkbox"
                        className="rounded border-gray-300"
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedRows(paginatedFunds.map((f) => f.fundData?.id || f.id));
                          } else {
                            setSelectedRows([]);
                          }
                        }}
                      />
                    </th>
                    {TAB_COLUMNS[activeDataTab]?.map((col) => (
                      <th
                        key={col.key}
                        onClick={() => handleSort(col.key)}
                        className="px-4 py-3 text-left text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100 transition-colors whitespace-nowrap"
                      >
                        <div className="flex items-center gap-1">
                          {col.label}
                          {sortConfig.key === col.key && (
                            <span className="text-indigo-600">
                              {sortConfig.direction === 'asc' ? '▲' : '▼'}
                            </span>
                          )}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {isLoading ? (
                    <tr>
                      <td
                        colSpan={(TAB_COLUMNS[activeDataTab]?.length || 0) + 1}
                        className="px-4 py-12 text-center text-gray-500"
                      >
                        <div className="flex items-center justify-center gap-3">
                          <svg className="animate-spin h-5 w-5 text-indigo-600" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Chargement...
                        </div>
                      </td>
                    </tr>
                  ) : paginatedFunds.length === 0 ? (
                    <tr>
                      <td
                        colSpan={(TAB_COLUMNS[activeDataTab]?.length || 0) + 1}
                        className="px-4 py-12 text-center text-gray-500"
                      >
                        Aucun fonds trouvé
                      </td>
                    </tr>
                  ) : (
                    paginatedFunds.map((item) => (
                      <tr
                        key={item.fundData?.id || item.id}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-4 py-3 text-center">
                          <input
                            type="checkbox"
                            checked={selectedRows.includes(item.fundData?.id || item.id)}
                            onChange={() => handleCheckboxChange(item.fundData?.id || item.id)}
                            className="rounded border-gray-300"
                          />
                        </td>
                        {TAB_COLUMNS[activeDataTab]?.map((col) => (
                          <td key={col.key} className="px-4 py-3 text-sm whitespace-nowrap">
                            {renderCell(item, col)}
                          </td>
                        ))}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {paginatedFunds.length > 0 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </div>
        </div>
      </main>
    </Fragment>
  );
}