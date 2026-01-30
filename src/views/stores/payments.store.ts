import { create } from 'zustand';

import { Result } from '@/src/core/entities';
import { PaymentRepository } from '@/src/data/repositories';
import { TCreditCard } from '@/src/data/types/params';

type PaymentState = {
  isFetching: boolean;
  paymentToken: string | null;
  error: string | null;
  tokenize: (
    repo: PaymentRepository,
    card: TCreditCard,
  ) => Promise<Result<string>>;
  loadToken: (repo: PaymentRepository) => Promise<void>;
};

export const usePaymentStore = create<PaymentState>((set) => ({
  isFetching: false,
  paymentToken: null,
  error: null,

  tokenize: async (repo, card) => {
    set({ isFetching: true, error: null });
    const result = await repo.addPaymentMethod(card);

    if (result.type === 'ok') {
      set({ paymentToken: result.data, isFetching: false });
    } else {
      set({ error: result.error.message, isFetching: false });
    }

    return result;
  },

  loadToken: async (repo) => {
    const result = await repo.loadTokenStorage();

    if (result.type === 'ok') {
      set({ paymentToken: result.data || null });
    }
  },
}));
