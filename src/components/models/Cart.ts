import { IProduct } from '../../types';

// Модель корзины: хранит товары, выбранные покупателем
export class Cart {
  private products: IProduct[] = [];

  getProducts(): IProduct[] {
    return this.products;
  }

  addProduct(product: IProduct): void {
    this.products.push(product);
  }

  removeProduct(product: IProduct): void {
    this.products = this.products.filter((item) => item.id !== product.id);
  }

  clearCart(): void {
    this.products = [];
  }

  getTotalPrice(): number {
    let total = 0;
    for (const product of this.products) {
      if (product.price !== null) {
        total = total + product.price;
      }
    }
    return total;
  }

  getTotalCount(): number {
    return this.products.length;
  }

  hasProduct(id: string): boolean {
    for (const product of this.products) {
      if (product.id === id) {
        return true;
      }
    }
    return false;
  }
}