'use client';

import { useState, useEffect, useCallback } from 'react';
import { urlconstant } from '@/app/constants';
import type { GraphDataPoint, ClassementExtended } from '@/types';
import Swal from 'sweetalert2';

// Types internes
interface FundData {
  data: any;
}

interface FundOption {
  value: number;
  label: string;
}

// Fonctions API
async function fetchFundDetails(id: number): Promise<FundData> {
  const response = await fetch(`${urlconstant}/api/valLiq/${id}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  return response.json();
}

async function fetchClassement(id: number): Promise<ClassementExtended> {
  const response = await fetch(`${urlconstant}/api/classementquartilemysql/${id}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  return response.json();
}

async function fetchAvailableDates(id: number): Promise<{ data: string[] }> {
  const response = await fetch(`${urlconstant}/api/getdateavailable/${id}`);
  return response.json();
}

async function fetchFavoriteStatus(fundId: number): Promise<{ success: boolean }> {
  const response = await fetch(`${urlconstant}/api/favoritesdata/${fundId}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  return response.json();
}

async function fetchAllFunds(): Promise<{ data: { funds: FundOption[] } }> {
  const response = await fetch(`${urlconstant}/api/searchFunds`);
  return response.json();
}

async function fetchPerformanceCategorie(id: number): Promise<FundData> {
  const response = await fetch(`${urlconstant}/api/performancescategorie/fond/${id}`);
  return response.json();
}

// Fonction utilitaire pour filtrer les données par période
function filterDataByPeriod(
  datasgraph: GraphDataPoint[],
  period: string,
  currentDate: Date,
  lastDate: Date
): GraphDataPoint[] {
  if (period === 'all') {
    return datasgraph;
  }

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

export function useFundData(fundId: number) {
  const [post, setPost] = useState<FundData | null>(null);
  const [postc, setPostc] = useState<FundData | null>(null);
  const [classement, setClassement] = useState<ClassementExtended | null>(null);
  const [fundsOptions, setFundsOptions] = useState<FundOption[]>([]);
  const [availableDates, setAvailableDates] = useState<string[]>([]);
  const [filteredData, setFilteredData] = useState<GraphDataPoint[]>([]);
  const [base100Data, setBase100Data] = useState<GraphDataPoint[]>([]);
  const [selectedPeriod, setSelectedPeriod] = useState('1 year');
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

        const [fundData, classementData, datesData, fundsData, favData, perfCategorie] = await Promise.all([
          fetchFundDetails(fundId),
          fetchClassement(fundId),
          fetchAvailableDates(fundId),
          fetchAllFunds(),
          fetchFavoriteStatus(fundId),
          fetchPerformanceCategorie(fundId),
        ]);

        setPost(fundData);
        setPostc(perfCategorie);
        setClassement(classementData);
        setAvailableDates(datesData.data || []);
        setIsFavorite(favData.success === true);

        // Mapper les options des fonds
        const mappedOptions = fundsData?.data?.funds?.map((fund: any) => ({
          value: fund.value,
          label: fund.label,
        })) || [];
        setFundsOptions(mappedOptions);

        Swal.close();
      } catch (err) {
        Swal.close();
        setError('Erreur lors du chargement des données');
        console.error('Error loading fund data:', err);
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, [fundId]);

  // Mettre à jour les données filtrées quand la période change
  useEffect(() => {
    if (!post?.data?.graphs) return;

    const datasgraph: GraphDataPoint[] = post.data.graphs.map((item: any) => ({
      name: item.dates,
      y: item.values,
      InRef: item.valuesInd,
    }));

    const currentDate = new Date();
    const lastDate = new Date(
      Math.max(...datasgraph.map((item) => new Date(item.name).getTime()))
    );

    const filtered = filterDataByPeriod(datasgraph, selectedPeriod, currentDate, lastDate);
    setFilteredData(filtered);

    const base100 = calculateBase100(filtered);
    setBase100Data(base100);
  }, [post, selectedPeriod]);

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

  // Vérifier si une date est disponible
  const isDateAvailable = useCallback((date: Date): boolean => {
    return availableDates.some((dateString) => {
      const availableDate = new Date(dateString);
      return (
        availableDate.getDate() === date.getDate() &&
        availableDate.getMonth() === date.getMonth() &&
        availableDate.getFullYear() === date.getFullYear()
      );
    });
  }, [availableDates]);

  // Export vers CSV
  const exportToCsv = useCallback(async (startDate: Date, endDate: Date, filename: string) => {
    const formatDate = (d: Date) => {
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };

    const response = await fetch(
      `${urlconstant}/api/exportToExcel?id=${fundId}&formattedDate=${formatDate(startDate)}&formattedDate1=${formatDate(endDate)}`,
      { method: 'GET' }
    );

    if (!response.ok) throw new Error('Failed to export data');

    const excelData = await response.json();
    const headers = Object.keys(excelData[0]);
    const csvContent = [headers.join(',')];

    excelData.forEach((row: Record<string, any>) => {
      const csvRow = headers.map((header) => `"${row[header]}"`).join(',');
      csvContent.push(csvRow);
    });

    const blob = new Blob([csvContent.join('\n')], { type: 'text/csv' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${filename}.csv`;
    link.click();
  }, [fundId]);

  return {
    // Data
    post,
    postc,
    classement,
    fundsOptions,
    availableDates,
    filteredData,
    base100Data,
    // State
    selectedPeriod,
    setSelectedPeriod,
    isFavorite,
    isLoading,
    error,
    // Actions
    toggleFavorite,
    isDateAvailable,
    exportToCsv,
  };
}
