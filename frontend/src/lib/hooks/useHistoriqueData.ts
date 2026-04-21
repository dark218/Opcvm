'use client';

import { useState, useEffect, useCallback } from 'react';
import { urlconstant } from '@/app/constants';
import type { GraphDataPoint } from '@/types';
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
  const response = await fetch(url, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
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

// Fonction utilitaire pour filtrer les données par période
function filterDataByPeriod(
  datasgraph: GraphDataPoint[],
  period: string,
  currentDate: Date,
  lastDate: Date
): GraphDataPoint[] {
  const yearsMap: Record<string, number> = {
    '1 year': 1,
    '3 years': 3,
    '5 years': 5,
  };

  const years = yearsMap[period] || 1;
  const startDate = new Date(lastDate);
  startDate.setFullYear(lastDate.getFullYear() - years);

  return datasgraph.filter((item) => {
    const itemDate = new Date(item.name);
    return itemDate >= startDate && itemDate <= currentDate;
  });
}

// Fonction pour calculer les données en base 100
function calculateBase100(filteredData: GraphDataPoint[]): GraphDataPoint[] {
  if (filteredData.length === 0) return [];

  const lastValue = filteredData[0].y;
  const lastValueInd = filteredData[0].InRef;

  return filteredData.map((item) => {
    const baseItem: GraphDataPoint = {
      name: item.name,
      y: (item.y / lastValue) * 100,
    };
    if (lastValueInd !== undefined && item.InRef !== undefined) {
      baseItem.InRef = (item.InRef / lastValueInd) * 100;
    }
    return baseItem;
  });
}

export function useHistoriqueData(fundId: number) {
  const [post, setPost] = useState<any>(null);
  const [fundsOptions, setFundsOptions] = useState<FundOption[]>([]);
  const [filteredData, setFilteredData] = useState<GraphDataPoint[]>([]);
  const [base100Data, setBase100Data] = useState<GraphDataPoint[]>([]);
  const [selectedPeriod, setSelectedPeriod] = useState('1 year');
  const [selectedDevise, setSelectedDevise] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [performances, setPerformances] = useState<PerformancesState>({
    monthlyPerformance: {},
    annualPerformance: {},
  });
  const [performancesIndices, setPerformancesIndices] = useState<PerformancesState>({
    monthlyPerformance: {},
    annualPerformance: {},
  });

  // Fonction pour traiter les données du graphique
  const processGraphData = useCallback((data: any, period: string) => {
    if (!data?.data?.graphs) return;

    const datasgraph: GraphDataPoint[] = data.data.graphs.map((item: any) => ({
      name: item.dates,
      y: item.values,
      InRef: item.valuesInd,
    }));

    const currentDate = new Date();
    const lastDate = new Date(
      Math.max(...datasgraph.map((item) => new Date(item.name).getTime()))
    );

    const filtered = filterDataByPeriod(datasgraph, period, currentDate, lastDate);
    setFilteredData(filtered);

    const base100 = calculateBase100(filtered);
    setBase100Data(base100);
  }, []);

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

        const [fundData, perfData, perfIndicesData, fundsData, favData] = await Promise.all([
          fetchFundDetails(fundId),
          fetchPerformanceMonthYear(fundId),
          fetchPerformanceIndiceMonthYear(fundId),
          fetchAllFunds(),
          fetchFavoriteStatus(fundId),
        ]);

        setPost(fundData);
        setPerformances(perfData);
        setPerformancesIndices(perfIndicesData);
        setIsFavorite(favData.success === true);

        const mappedOptions = fundsData?.data?.funds?.map((fund: any) => ({
          value: fund.value,
          label: fund.label,
        })) || [];
        setFundsOptions(mappedOptions);

        processGraphData(fundData, selectedPeriod);

        Swal.close();
      } catch (err) {
        Swal.close();
        console.error('Error loading historique data:', err);
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, [fundId]);

  // Mettre à jour les données quand la période change
  useEffect(() => {
    if (post) {
      processGraphData(post, selectedPeriod);
    }
  }, [selectedPeriod, post, processGraphData]);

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

      const [fundData, perfData, perfIndicesData] = await Promise.all([
        fetchFundDetails(fundId, devise || undefined),
        fetchPerformanceMonthYear(fundId, devise || undefined),
        fetchPerformanceIndiceMonthYear(fundId, devise || undefined),
      ]);

      setPost(fundData);
      setPerformances(perfData);
      setPerformancesIndices(perfIndicesData);
      processGraphData(fundData, selectedPeriod);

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
  }, [fundId, selectedPeriod, processGraphData]);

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

  return {
    // Data
    post,
    fundsOptions,
    filteredData,
    base100Data,
    performances,
    performancesIndices,
    // State
    selectedPeriod,
    setSelectedPeriod,
    selectedDevise,
    isFavorite,
    isLoading,
    // Actions
    handleDeviseChange,
    toggleFavorite,
  };
}