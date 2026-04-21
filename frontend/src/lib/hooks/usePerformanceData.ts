'use client';

import { useState, useEffect, useCallback } from 'react';
import { urlconstant } from '@/app/constants';
import Swal from 'sweetalert2';

interface PerformancesState {
  monthlyPerformance: Record<string, number>;
  annualPerformance: Record<string, number>;
}

interface FundOption {
  value: number;
  label: string;
}

// Fonctions API
async function fetchFundDetails(id: number, devise?: string) {
  const url = devise && (devise === 'EUR' || devise === 'USD')
    ? `${urlconstant}/api/valLiqdev/${id}/${devise}`
    : `${urlconstant}/api/valLiq/${id}`;
  const response = await fetch(url);
  return response.json();
}

async function fetchPerformancesIndice(id: number, devise?: string) {
  const url = devise
    ? `${urlconstant}/api/performancesindice/fond/${id}?query=${devise}`
    : `${urlconstant}/api/performancesindice/fond/${id}`;
  const response = await fetch(url);
  return response.json();
}

async function fetchPerformancesCategorie(id: number, devise?: string) {
  const url = devise
    ? `${urlconstant}/api/performancescategorie/fond/${id}?query=${devise}`
    : `${urlconstant}/api/performancescategorie/fond/${id}`;
  const response = await fetch(url);
  return response.json();
}

async function fetchPerformanceMonthYear(id: number, devise?: string) {
  const url = devise
    ? `${urlconstant}/api/performancemonthyear/fond/${id}?query=${devise}`
    : `${urlconstant}/api/performancemonthyear/fond/${id}`;
  const response = await fetch(url);
  return response.json();
}

async function fetchPerformanceIndiceMonthYear(id: number, devise?: string) {
  const url = devise
    ? `${urlconstant}/api/performanceindicemonthyear/fond/${id}?query=${devise}`
    : `${urlconstant}/api/performanceindicemonthyear/fond/${id}`;
  const response = await fetch(url);
  return response.json();
}

async function fetchAllFunds() {
  const response = await fetch(`${urlconstant}/api/searchFunds`);
  return response.json();
}

async function fetchFavoriteStatus(fundId: number) {
  const response = await fetch(`${urlconstant}/api/favoritesdata/${fundId}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  return response.json();
}

export function usePerformanceData(fundId: number) {
  const [post, setPost] = useState<any>(null);
  const [posti, setPosti] = useState<any>(null); // Performances indice
  const [postc, setPostc] = useState<any>(null); // Performances catégorie
  const [fundsOptions, setFundsOptions] = useState<FundOption[]>([]);
  const [selectedDevise, setSelectedDevise] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTable, setActiveTable] = useState<'glissantes' | 'calendaires'>('glissantes');
  const [performances, setPerformances] = useState<PerformancesState>({
    monthlyPerformance: {},
    annualPerformance: {},
  });
  const [performancesIndices, setPerformancesIndices] = useState<PerformancesState>({
    monthlyPerformance: {},
    annualPerformance: {},
  });

  // Charger les données initiales
  useEffect(() => {
    async function loadData() {
      try {
        Swal.fire({
          title: 'Veuillez patienter',
          html: 'Chargement des résultats en cours...',
          allowOutsideClick: false,
          didOpen: () => Swal.showLoading(),
        });

        const [fundData, indiceData, categorieData, perfData, perfIndData, fundsData, favData] = await Promise.all([
          fetchFundDetails(fundId),
          fetchPerformancesIndice(fundId),
          fetchPerformancesCategorie(fundId),
          fetchPerformanceMonthYear(fundId),
          fetchPerformanceIndiceMonthYear(fundId),
          fetchAllFunds(),
          fetchFavoriteStatus(fundId),
        ]);

        setPost(fundData);
        setPosti(indiceData);
        setPostc(categorieData);
        setPerformances(perfData);
        setPerformancesIndices(perfIndData);
        setIsFavorite(favData.success === true);

        const mappedOptions = fundsData?.data?.funds?.map((fund: any) => ({
          value: fund.value,
          label: fund.label,
        })) || [];
        setFundsOptions(mappedOptions);

        Swal.close();
      } catch (err) {
        Swal.close();
        console.error('Error loading performance data:', err);
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, [fundId]);

  // Changer de devise
  const handleDeviseChange = useCallback(async (devise: string) => {
    try {
      Swal.fire({
        title: 'Veuillez patienter',
        html: 'Chargement des résultats en cours...',
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading(),
      });

      setSelectedDevise(devise);

      const [fundData, indiceData, categorieData, perfData, perfIndData] = await Promise.all([
        fetchFundDetails(fundId, devise || undefined),
        fetchPerformancesIndice(fundId, devise || undefined),
        fetchPerformancesCategorie(fundId, devise || undefined),
        fetchPerformanceMonthYear(fundId, devise || undefined),
        fetchPerformanceIndiceMonthYear(fundId, devise || undefined),
      ]);

      setPost(fundData);
      setPosti(indiceData);
      setPostc(categorieData);
      setPerformances(perfData);
      setPerformancesIndices(perfIndData);

      Swal.close();
    } catch (err) {
      Swal.close();
      Swal.fire({
        title: 'Erreur',
        text: 'Une erreur s\'est produite lors du chargement des résultats.',
        icon: 'error',
      });
      console.error('Error changing devise:', err);
    }
  }, [fundId]);

  // Toggle favori
  const toggleFavorite = useCallback(async (userId: number | null) => {
    if (!userId) return;

    try {
      if (isFavorite) {
        await fetch(`${urlconstant}/api/favorites/remove/${fundId}/${userId}`, { method: 'GET' });
      } else {
        await fetch(`${urlconstant}/api/favorites/add`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fund_id: fundId, user_id: userId }),
        });
      }
      setIsFavorite((prev) => !prev);
      return !isFavorite;
    } catch (err) {
      console.error('Erreur lors de la gestion des favoris:', err);
      throw err;
    }
  }, [fundId, isFavorite]);

  // Toggle table type
  const toggleTable = useCallback(() => {
    setActiveTable((prev) => prev === 'glissantes' ? 'calendaires' : 'glissantes');
  }, []);

  return {
    // Data
    post,
    posti,
    postc,
    fundsOptions,
    performances,
    performancesIndices,
    // State
    selectedDevise,
    isFavorite,
    isLoading,
    activeTable,
    // Actions
    handleDeviseChange,
    toggleFavorite,
    toggleTable,
  };
}
