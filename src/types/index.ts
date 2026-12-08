export type ApiPostMethods = 'POST' | 'PUT' | 'DELETE';

export interface IApi {
  get<T extends object>(uri: string): Promise<T>;
  post<T extends object>(uri: string, data: object, method?: ApiPostMethods): Promise<T>;
}

// способ оплаты
export type TPayment = 'card' | 'cash' | '';

// товар
export interface IProduct {
  id: string;
  description: string;
  image: string;
  title: string;
  category: string;
  price: number | null;
}

// покупатель
export interface IBuyer {
  payment: TPayment;
  email: string;
  phone: string;
  address: string;
}

// ошибки валидации
export interface IErrors {
  payment?: string;
  email?: string;
  phone?: string;
  address?: string;
}


export interface IProductsResponse {
  total: number;
  items: IProduct[];
}

// данные заказа
export interface IOrderRequest extends IBuyer {
  total: number;
  items: string[];
}


export interface IOrderResponse {
  id: string;
  total: number;
}


export interface ILarekApi {
  getProducts(): Promise<IProductsResponse>;
  postOrder(order: IOrderRequest): Promise<IOrderResponse>;
}