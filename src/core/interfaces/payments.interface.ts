import { TCreditCard } from '@/src/data/types/params';

export interface IPaymentDataSource {
  tokenizeCard: (card: TCreditCard) => Promise<string>;
}
