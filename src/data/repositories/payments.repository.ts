import { Result } from '@/src/core/entities';
import { IPaymentDataSource, IStorageDataSource } from '@/src/core/interfaces';
import { to } from '../helpers';
import { TCreditCard } from '../types/params';

export class PaymentRepository {
  constructor(
    private readonly paymentService: IPaymentDataSource,
    private readonly storageService: IStorageDataSource,
  ) {}

  async addPaymentMethod(card: TCreditCard): Promise<Result<string>> {
    const result = await to(this.paymentService.tokenizeCard(card));

    if (result.type === 'error') {
      throw result.error;
    }

    await this.storageService.save('@payment_token', result.data);

    return result;
  }

  async loadTokenStorage() {
    return to(this.storageService.get<string>('@payment_token'));
  }
}
