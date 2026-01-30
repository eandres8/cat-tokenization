import { useEffect, useState } from 'react';

import { useDI } from '@/src/context/diContext';
import { Cat } from '@/src/core/entities';
import { useCatsDataStore } from '../stores';
import { usePaymentStore } from '../stores/payments.store';

const LIMIT_FREE_FAV: number = 3;

export const useCatsViewModel = () => {
  const { catsRepository, paymentsRepository } = useDI();
  const [modalVisible, setModalVisible] = useState(false);
  const {
    cats,
    removeFavorite,
    isFetching,
    loadCatList,
    addFavorite,
    favoriteIdx,
  } = useCatsDataStore();
  const { paymentToken, loadToken } = usePaymentStore();

  const handleAddToFav = (cat: Cat) => {
    if (favoriteIdx.includes(cat.id)) {
      removeFavorite(catsRepository, cat);
      return;
    }

    if (favoriteIdx.length < LIMIT_FREE_FAV || !!paymentToken) {
      addFavorite(catsRepository, cat);
      return;
    }

    setModalVisible(true);
  };

  const handleRequestCatList = async () => loadCatList(catsRepository);

  useEffect(() => {
    handleRequestCatList();
    loadToken(paymentsRepository);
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
