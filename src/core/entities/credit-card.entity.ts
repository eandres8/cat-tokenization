export type TCardBrand = 'visa' | 'mastercard' | 'unknown';

export class CreditCard {
  static getCardBrand(number: string): TCardBrand {
    const cleanNumber = number.replace(/\D/g, '');
    if (cleanNumber.startsWith('4')) return 'visa';
    if (/^(5[1-5]|222[1-9]|22[3-9]|2[3-6]|27[01]|2720)/.test(cleanNumber)) {
      return 'mastercard';
    }
    return 'unknown';
  }

  static formatCardNumber(text: string): string {
    return text
      .replace(/\D/g, '')
      .replace(/(.{4})/g, '$1 ')
      .trim()
      .slice(0, 19);
  }
}
