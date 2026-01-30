import { useEffect, useState } from 'react';

import { Cat, Ok } from '@/src/core/entities';
import { CatApiRepository } from '@/src/data/repositories';

export const useItemsViewModel = (repository: CatApiRepository) => {
  const [items, setItems] = useState<Cat[]>([]);
  const [favorites, setFavorites] = useState<Cat[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const [all, favs] = await Promise.all([
        repository.getCatList(),
        repository.getFavorites(),
      ]);
      setItems((all as Ok<Cat[]>).data);
      setFavorites(favs);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = async (item: Cat) => {
    const isFav = favorites.some((f) => f.id === item.id);
    const newFavs = isFav
      ? favorites.filter((f) => f.id !== item.id)
      : [...favorites, item];

    setFavorites(newFavs);
    await repository.saveFavorites(newFavs);
  };

  useEffect(() => {
    loadData();
  }, []);

  return { items, favorites, loading, toggleFavorite };
};
