# Проект «Web-ларёк»

Первая часть проектной работы. Сейчас в проекте реализована логика работы с данными и запросы к серверу. Отрисовка интерфейса будет во второй части.

## Инструкция по запуску

1. Установите зависимости:
   ```bash
   npm install
В корне проекта создайте файл .env и добавьте в него строку:

env
VITE_API_ORIGIN=https://larek.ffapi.ru
Запустите проект:

bash
npm run dev
Проверить сборку проекта:

bash
npm run build
Применяемый паттерн проектирования
Проект написан по MVP (Model-View-Presenter):

Model (Модель) — классы, которые хранят данные и работают с ними (Catalog, Cart, Buyer). Они не зависят от вёрстки и сервера.

View (Представление) — вёрстка и компоненты, которые отвечают за внешний вид.

Presenter (Презентер) — связывает Модель и Представление: передаёт данные из моделей в интерфейс и обрабатывает действия пользователя.

Базовые классы
В проекте используется готовый базовый код (стартер):

Api — класс для выполнения GET и POST запросов на сервер.

EventBroker — брокер событий, нужен для связи между компонентами.

Утилиты для HTML — вспомогательные функции для работы с элементами страницы.

Данные (Типы)
Все интерфейсы и типы находятся в файле src/types/index.ts:

IProduct — описывает товар: id, title, description, category, image, price (может быть числом или null).

IBuyer — данные покупателя: способ оплаты (payment), адрес (address), телефон (phone) и почта (email).

TPayment — тип для способа оплаты (принимает значения 'card', 'cash' или пустую строку).

IErrors — объект для хранения текстов ошибок валидации.

IProductsResponse — ответ сервера при получении каталога (содержит total и массив items).

IOrderRequest — данные, отправляемые на сервер при оформлении заказа.

IOrderResponse — ответ сервера после успешного заказа (содержит id и total).

Модели данных
Модели данных только хранят информацию и не зависят от вёрстки или API. Находятся в папке src/components/models.

1. Класс Catalog
Назначение: хранит массив всех товаров и товар для подробного просмотра.
Конструктор: без параметров.
Поля:

private products: IProduct[] — массив всех товаров.

private selectedProduct: IProduct | null — выбранный товар для подробного просмотра.
Методы:

setProducts(products: IProduct[]): void — сохраняет массив товаров.

getProducts(): IProduct[] — возвращает массив товаров.

getProductById(id: string): IProduct | undefined — находит товар по id.

setSelectedProduct(product: IProduct): void — сохраняет товар для просмотра.

getSelectedProduct(): IProduct | null — возвращает товар для просмотра.

2. Класс Cart
Назначение: хранит товары, выбранные покупателем для покупки.
Конструктор: без параметров.
Поля:

private products: IProduct[] — массив товаров в корзине.
Методы:

getProducts(): IProduct[] — возвращает товары из корзины.

addProduct(product: IProduct): void — добавляет товар в корзину.

removeProduct(product: IProduct): void — удаляет товар из корзины.

clearCart(): void — очищает корзину.

getTotalPrice(): number — возвращает общую стоимость товаров.

getTotalCount(): number — возвращает количество товаров.

hasProduct(id: string): boolean — проверяет наличие товара в корзине по id.

3. Класс Buyer
Назначение: хранит данные покупателя и проверяет их на ошибки.
Конструктор: без параметров.
Поля:

private payment: TPayment — способ оплаты.

private address: string — адрес доставки.

private email: string — почта.

private phone: string — телефон.
Методы:

setPayment(payment: TPayment): void — сохраняет способ оплаты.

setAddress(address: string): void — сохраняет адрес.

setEmail(email: string): void — сохраняет почту.

setPhone(phone: string): void — сохраняет телефон.

getBuyerData(): IBuyer — возвращает все данные покупателя.

clearBuyerData(): void — очищает данные.

validate(): IErrors — проверяет поля на заполненность и возвращает объект с ошибками (если ошибок нет, возвращает пустой объект).

Слой коммуникации
За работу с сервером отвечает класс LarekAPI (файл src/components/api/LarekAPI.ts). Он использует композицию: принимает в конструктор экземпляр класса Api и использует его методы.

Методы:

getProducts(): Promise<IProductsResponse> — делает GET-запрос на /product/ и получает каталог товаров.

postOrder(order: IOrderRequest): Promise<IOrderResponse> — делает POST-запрос на /order/ и отправляет данные заказа. 