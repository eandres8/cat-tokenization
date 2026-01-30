import { create } from 'zustand';

import { Cat } from '@/src/core/entities';
import { CatApiRepository } from '@/src/data/repositories';

type TCatsState = {
  cats: Cat[];
  favorites: Cat[];
  favoriteIdx: string[];
  isFetching: boolean;
};

type TCatsActions = {
  loadCatList: (repository: CatApiRepository) => Promise<void>;
  addFavorite: (fav: Cat) => void;
  removeFavorite: (fav: Cat) => void;
};

const initialState: TCatsState = {
  cats: [],
  favorites: [],
  favoriteIdx: [],
  isFetching: false,
};

export const useCatsDataStore = create<TCatsState & TCatsActions>(
  (set, get) => ({
    ...initialState,

    loadCatList: async (repository) => {
      set(() => ({ isFetching: true }));
      const result = await repository.getCatList();

      if (result.type === 'ok') {
        set(({ cats }) => ({
          isFetching: false,
          cats: [...cats, ...result.data],
        }));
        return;
      }

      set(() => ({ isFetching: false }));
    },

    addFavorite: (fav) => {
      set(({ cats, favorites, favoriteIdx }) => ({
        favoriteIdx: [...favoriteIdx, fav.id],
        favorites: [...favorites, fav],
        cats: cats.map((cat) => (cat.id === fav.id ? cat.toggleFav() : cat)),
      }));
    },

    removeFavorite: (cat) => {
      set(({ favoriteIdx, favorites, cats }) => ({
        favoriteIdx: favoriteIdx.filter((fi) => fi !== cat.id),
        favorites: favorites.filter((f) => f.id !== cat.id),
        cats: cats.map((c) =>
          cat.id === c.id ? cat.copyWith({ isFav: false }) : c,
        ),
      }));
    },
  }),
);
