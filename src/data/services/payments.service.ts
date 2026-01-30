import { IPaymentDataSource } from '@/src/core/interfaces';
import { TCreditCard } from '../types/params';

export function PaymentsService(): IPaymentDataSource {
  const tokenizeCard = async (card: TCreditCard): Promise<string> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (card.number.startsWith('4242')) {
          const fakeToken = `tok_dev_${Math.random().toString(36).substr(2, 9)}`;
          resolve(fakeToken);
        } else {
          reject(new Error('Tarjeta rechazada por el emisor'));
        }
      }, 2000);
    });
  };

  return { tokenizeCard };
}
