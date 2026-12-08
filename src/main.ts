import './scss/styles.scss';

import { Api } from './components/base/Api';
import { LarekAPI } from './components/api/LarekAPI';
import { Catalog } from './components/models/Catalog';
import { Cart } from './components/models/Cart';
import { Buyer } from './components/models/Buyer';
import { apiProducts } from './utils/data';
import { API_URL } from './utils/constants';

const catalog = new Catalog();
const cart = new Cart();
const buyer = new Buyer();
const api = new Api(API_URL);
const larekApi = new LarekAPI(api);

// ---------- Catalog ----------
console.log('=== Проверка Catalog ===');

catalog.setProducts(apiProducts.items);
console.log('Массив товаров из каталога:', catalog.getProducts());

const firstProduct = catalog.getProducts()[0];
const secondProduct = catalog.getProducts()[1];

console.log('Товар по id:', catalog.getProductById(firstProduct.id));
console.log('Товар по несуществующему id:', catalog.getProductById('нет-такого-id'));

catalog.setSelectedProduct(firstProduct);
console.log('Товар для подробного просмотра:', catalog.getSelectedProduct());

// ---------- Cart ----------
console.log('=== Проверка Cart ===');

cart.addProduct(firstProduct);
cart.addProduct(secondProduct);
console.log('Товары в корзине после добавления:', cart.getProducts());
console.log('Количество товаров в корзине:', cart.getTotalCount());
console.log('Общая стоимость корзины:', cart.getTotalPrice());
console.log('Первый товар есть в корзине:', cart.hasProduct(firstProduct.id));

cart.removeProduct(firstProduct);
console.log('Товары в корзине после удаления:', cart.getProducts());
console.log('Первый товар есть в корзине после удаления:', cart.hasProduct(firstProduct.id));

cart.clearCart();
console.log('Товары в корзине после очистки:', cart.getProducts());

// ---------- Buyer ----------
console.log('=== Проверка Buyer ===');

console.log('Ошибки при пустых данных:', buyer.validate());

buyer.setAddress('Москва, ул. Ленина, 1');
console.log('Данные после сохранения только адреса:', buyer.getBuyerData());
console.log('Ошибки, когда заполнен только адрес:', buyer.validate());

buyer.setPayment('card');
buyer.setEmail('test@mail.ru');
buyer.setPhone('+79991112233');
console.log('Все данные покупателя:', buyer.getBuyerData());
console.log('Ошибки при полностью заполненных данных:', buyer.validate());

buyer.clearBuyerData();
console.log('Данные покупателя после очистки:', buyer.getBuyerData());

// ---------- Сервер ----------
console.log('=== Запрос товаров с сервера ===');

larekApi
  .getProducts()
  .then((response) => {
    console.log('Объект, полученный с сервера:', response);
    catalog.setProducts(response.items);
    console.log('Каталог после сохранения товаров с сервера:', catalog.getProducts());
  })
  .catch((error) => {
    console.error('Ошибка при получении товаров:', error);
  });