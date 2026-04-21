'use client';

import { useState, useEffect, useCallback } from 'react';
import { fundsService } from '@/services';
import type { FundDetails, Classement } from '@/types';

interface UseFundOptions {
  fetchClassement?: boolean;
  fetchPerformance?: boolean;
}

export function useFund(fundId: number, options: UseFundOptions = {}) {
  const { fetchClassement = false, fetchPerformance = false } = options;

  const [fund, setFund] = useState<FundDetails | null>(null);
  const [classement, setClassement] = useState<Classement | null>(null);
  const [performance, setPerformance] = useState<unknown>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchFund = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Fetch fund details
      const fundData = await fundsService.getById(fundId);
      setFund(fundData);

      // Optionally fetch classement
      if (fetchClassement) {
        const classementData = await fundsService.getClassement(fundId);
        setClassement(classementData);
      }

      // Optionally fetch performance
      if (fetchPerformance) {
        const perfData = await fundsService.getPerformanceCategorie(fundId);
        setPerformance(perfData);
      }
    } catch (err) {
      setError(err as Error);
      console.error('Error fetching fund:', err);
    } finally {
      setIsLoading(false);
    }
  }, [fundId, fetchClassement, fetchPerformance]);

  useEffect(() => {
    if (fundId) {
      fetchFund();
    }
  }, [fundId, fetchFund]);

  const refetch = useCallback(() => {
    fetchFund();
  }, [fetchFund]);

  return {
    fund,
    classement,
    performance,
    isLoading,
    error,
    refetch,
  };
}

// Hook pour la recherche de fonds
export function useFundSearch() {
  const [funds, setFunds] = useState<unknown[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const search = useCallback(async (filters?: {
    pays?: string;
    societe?: string;
    categorie?: string;
  }) => {
    try {
      setIsLoading(true);
      setError(null);

      const data = filters
        ? await fundsService.searchWithFilters(filters)
        : await fundsService.search();

      setFunds(data.data.funds || []);
    } catch (err) {
      setError(err as Error);
      console.error('Error searching funds:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    funds,
    isLoading,
    error,
    search,
  };
}
