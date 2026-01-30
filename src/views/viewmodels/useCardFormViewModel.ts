// src/presentation/viewmodels/useCardFormViewModel.ts
import { useState } from 'react';

import { useDI } from '@/src/context/diContext';
import { CreditCard } from '@/src/core/entities';
import { usePaymentStore } from '../stores/payments.store';

export const useCardFormViewModel = () => {
  const { paymentsRepository } = useDI();

  const [number, setNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const { tokenize, isFetching, error, paymentToken } = usePaymentStore();

  const brand = CreditCard.getCardBrand(number);

  const handleNumberChange = (text: string) => {
    setNumber(CreditCard.formatCardNumber(text));
  };

  const submit = async () => {
    return await tokenize(paymentsRepository, {
      number: number.replace(/\s/g, ''),
      expiry,
      cvv,
      holderName: 'USUARIO PRUEBA',
    });
  };

  return {
    number,
    expiry,
    cvv,
    brand,
    isFetching,
    error,
    paymentToken,
    handleNumberChange,
    setExpiry,
    setCvv,
    submit,
    isValid: number.length >= 19 && cvv.length >= 3 && expiry.length >= 5,
  };
};
