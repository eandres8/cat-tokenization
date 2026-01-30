import { useEffect, useState } from 'react';

import { useDI } from '@/src/context/diContext';
import { Cat } from '@/src/core/entities';
import { useCatsDataStore } from '../stores';

const LIMIT_FREE_FAV: number = 3;

export const useCatsViewModel = () => {
  const { catsRepository } = useDI();
  const [modalVisible, setModalVisible] = useState(false);
  const {
    cats,
    removeFavorite,
    isFetching,
    loadCatList,
    addFavorite,
    favoriteIdx,
  } = useCatsDataStore();

  const handleAddToFav = (cat: Cat) => {
    if (favoriteIdx.includes(cat.id)) {
      removeFavorite(cat);
      return;
    }

    if (favoriteIdx.length < LIMIT_FREE_FAV) {
      addFavorite(cat);
      return;
    }

    setModalVisible(true);
  };

  const handleRequestCatList = async () => loadCatList(catsRepository);

  useEffect(() => {
    handleRequestCatList();
  }, []);

  return {
    cats,
    isFetching,
    handleAddToFav,
    handleRequestCatList,
    modalVisible,
    setModalVisible,
  };
};
