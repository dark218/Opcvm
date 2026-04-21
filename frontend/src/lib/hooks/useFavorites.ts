'use client';

import { useState, useCallback, useEffect } from 'react';
import { favoritesService } from '@/services';
import { useAuth } from './useAuth';

export function useFavorites(fundId?: number) {
  const { userId, isLoggedIn } = useAuth();
  const [isFavorite, setIsFavorite] = useState(false);
  const [favorites, setFavorites] = useState<unknown[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Check if current fund is favorite
  useEffect(() => {
    if (fundId && userId && isLoggedIn) {
      checkFavorite();
    }
  }, [fundId, userId, isLoggedIn]);

  const checkFavorite = useCallback(async () => {
    if (!fundId || !userId) return;

    try {
      const result = await favoritesService.check(fundId, userId);
      setIsFavorite(result.isFavorite);
    } catch (error) {
      // If check endpoint doesn't exist, try getting all favorites
      console.warn('Favorite check failed, fetching all favorites');
    }
  }, [fundId, userId]);

  const toggleFavorite = useCallback(async () => {
    if (!fundId || !userId) return;

    setIsLoading(true);
    try {
      if (isFavorite) {
        await favoritesService.remove(fundId, userId);
        setIsFavorite(false);
      } else {
        await favoritesService.add(fundId, userId);
        setIsFavorite(true);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [fundId, userId, isFavorite]);

  const fetchFavorites = useCallback(async () => {
    if (!userId) return;

    setIsLoading(true);
    try {
      const result = await favoritesService.getByUser(userId);
      setFavorites(result.data || []);
    } catch (error) {
      console.error('Error fetching favorites:', error);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  return {
    isFavorite,
    setIsFavorite,
    favorites,
    isLoading,
    toggleFavorite,
    fetchFavorites,
    canFavorite: isLoggedIn && !!userId,
  };
}
