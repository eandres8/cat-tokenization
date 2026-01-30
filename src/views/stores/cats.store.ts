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
  addFavorite: (repository: CatApiRepository, fav: Cat) => Promise<void>;
  removeFavorite: (repository: CatApiRepository, fav: Cat) => Promise<void>;
  loadFavorites: (repository: CatApiRepository) => Promise<[Cat[], string[]]>;
  saveFavorites: (repository: CatApiRepository, cats: Cat[]) => Promise<void>;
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

    loadFavorites: async (repository) => {
      const result = await repository.getFavorites();

      if (result.type === 'error') {
        return [[], []];
      }

      return [result.data, result.data.map((c) => c.id)];
    },

    loadCatList: async (repository) => {
      set(() => ({ isFetching: true }));
      const result = await repository.getCatList();
      const [favorites, favoriteIdx] = await get().loadFavorites(repository);

      if (result.type === 'ok') {
        set(({ cats }) => ({
          isFetching: false,
          cats: [
            ...cats,
            ...result.data.map((c) =>
              c.copyWith({ isFav: favoriteIdx.includes(c.id) }),
            ),
          ],
          favoriteIdx,
          favorites,
        }));
        return;
      }

      set(() => ({ isFetching: false }));
    },

    saveFavorites: async (repo, cats) => {
      await repo.saveFavorites(cats);
    },

    addFavorite: async (repo, fav) => {
      const favoriteIdx = [...get().favoriteIdx, fav.id];
      const favorites = [...get().favorites, fav.toggleFav()];

      await get().saveFavorites(repo, favorites);

      set(({ cats }) => ({
        favoriteIdx,
        favorites,
        cats: cats.map((cat) => (cat.id === fav.id ? cat.toggleFav() : cat)),
      }));
    },

    removeFavorite: async (repo, cat) => {
      const favoriteIdx = get().favoriteIdx.filter((fi) => fi !== cat.id);
      const favorites = get().favorites.filter((f) => f.id !== cat.id);

      await get().saveFavorites(repo, favorites);

      set(({ cats }) => ({
        favoriteIdx,
        favorites,
        cats: cats.map((c) =>
          cat.id === c.id ? cat.copyWith({ isFav: false }) : c,
        ),
      }));
    },
  }),
);
