export type ApiPostMethods = 'POST' | 'PUT' | 'DELETE';

export interface IApi {
  get<T extends object>(uri: string): Promise<T>;
  post<T extends object>(uri: string, data: object, method?: ApiPostMethods): Promise<T>;
}

// Способ оплаты. Пустая строка значит, что оплата ещё не выбрана
export type TPayment = 'card' | 'cash' | '';

// Товар
export interface IProduct {
  id: string;
  description: string;
  image: string;
  title: string;
  category: string;
  price: number | null;
}

// Данные покупателя
export interface IBuyer {
  payment: TPayment;
  email: string;
  phone: string;
  address: string;
}

// Ошибки валидации: есть только у незаполненных полей
export interface IErrors {
  payment?: string;
  email?: string;
  phone?: string;
  address?: string;
}

// Ответ сервера на GET /product/
export interface IProductsResponse {
  total: number;
  items: IProduct[];
}

// Данные заказа для POST /order/
export interface IOrderRequest extends IBuyer {
  total: number;
  items: string[];
}

// Ответ сервера на POST /order/
export interface IOrderResponse {
  id: string;
  total: number;
}

// Что должен уметь класс для работы с сервером
export interface ILarekApi {
  getProducts(): Promise<IProductsResponse>;
  postOrder(order: IOrderRequest): Promise<IOrderResponse>;
}