import { useDI } from '@/src/context/diContext';
import { Cat } from '@/src/core/entities';
import { useCatsDataStore } from '../stores';

export const useCatsFavoriteViewModel = () => {
  const { catsRepository } = useDI();

  const { favorites, removeFavorite } = useCatsDataStore();

  const handleRemoveFavorite = (cat: Cat) => {
    removeFavorite(catsRepository, cat);
  };

  return {
    favorites,
    handleRemoveFavorite,
  };
};
