import { IBuyer, IErrors, TPayment } from '../../types';

// Модель покупателя: хранит данные для заказа и проверяет их
export class Buyer {
  private payment: TPayment = '';
  private address: string = '';
  private email: string = '';
  private phone: string = '';

  setPayment(payment: TPayment): void {
    this.payment = payment;
  }

  setAddress(address: string): void {
    this.address = address;
  }

  setEmail(email: string): void {
    this.email = email;
  }

  setPhone(phone: string): void {
    this.phone = phone;
  }

  getBuyerData(): IBuyer {
    return {
      payment: this.payment,
      address: this.address,
      email: this.email,
      phone: this.phone,
    };
  }

  clearBuyerData(): void {
    this.payment = '';
    this.address = '';
    this.email = '';
    this.phone = '';
  }

  validate(): IErrors {
    const errors: IErrors = {};

    if (this.payment === '') {
      errors.payment = 'Не выбран вид оплаты';
    }
    if (this.address === '') {
      errors.address = 'Укажите адрес доставки';
    }
    if (this.email === '') {
      errors.email = 'Укажите email';
    }
    if (this.phone === '') {
      errors.phone = 'Укажите телефон';
    }

    return errors;
  }
}