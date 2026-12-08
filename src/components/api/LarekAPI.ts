import { IApi, ILarekApi, IOrderRequest, IOrderResponse, IProductsResponse } from '../../types';

// Класс для работы с сервером. Api передаётся в конструктор (композиция)
export class LarekAPI implements ILarekApi {
  private api: IApi;

  constructor(api: IApi) {
    this.api = api;
  }

  getProducts(): Promise<IProductsResponse> {
    return this.api.get<IProductsResponse>('/product/');
  }

  postOrder(order: IOrderRequest): Promise<IOrderResponse> {
    return this.api.post<IOrderResponse>('/order/', order);
  }
}