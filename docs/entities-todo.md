# Entity: что исправить

Состояние на 2026-12-07. Ветка в работе, `tsc` пока выдаёт ошибки (см. внизу).

## Как продолжить на другом компьютере

```bash
git fetch && git checkout feature/db-entities
pnpm install
cp .env.example .env        # значения по умолчанию подходят
docker compose up -d        # PostgreSQL на 127.0.0.1:5432
```

Если порт 5432 занят другим контейнером (на домашней машине был `postgres18`), остановите его или поменяйте `DB_PORT` в `.env`.

## Что разобрано

- `@ManyToOne` стоит на стороне «многих», создаёт внешний ключ; `@OneToMany` — обратная сторона, колонки в базе не создаёт.
- Связь и число на одном поле ставить нельзя. Нужны два поля: объект (`seller: Relation<User>` + `@JoinColumn`) и колонка (`@Column() sellerId: number`).
- Второй аргумент `@ManyToOne(() => User, (u) => u.products)` — это поле обратной стороны, а не `id`.
- Многие-ко-многим (заказ ↔ товар) раскладывается на два `@ManyToOne` в `OrderItem`.
- Вычисляемый ключ `{ [OrderStatus.CREATED]: [...] }`: скобки вычисляют выражение и делают результат ключом.

## `order-status.enum.ts`

- [ ] `DELIVERED` → только `RECEIVED` (сейчас ещё `CANCELLED`).
- [ ] `RECEIVED` → только `RETURNED` (сейчас ещё `CANCELLED`).
- [x] Синтаксис вычисляемых ключей исправлен, конечные статусы описаны.

## `order.entity.ts`

- [ ] Удалить `name`.
- [ ] Удалить `seller` и `sellerId`: продавец относится к товару, а не к заказу.
- [ ] `buyerId` (строки 29–31): сейчас `@Column` + `@ManyToOne` на одном числе. Сделать два поля: `buyer: Relation<User>` с `@JoinColumn({ name: 'buyerId' })` и `@Column() buyerId: number`.
- [ ] Убрать второй аргумент `(user) => user.id` у `@ManyToOne`.
- [ ] `status: string` → `status: OrderStatus`.
- [ ] `createdAt`: `@Column()` → `@CreateDateColumn()`.
- [ ] `@Entity('order')` → `@Entity('orders')` (`order` зарезервировано в SQL).
- [ ] Добавить `@OneToMany(() => OrderItem, (i) => i.order) items: Relation<OrderItem[]>`.
- [ ] Ошибка TS1272: импортировать `Relation` как `type Relation` (или `import type`).

## `orderItem.entity.ts` (не тронут)

- [ ] `orderId`: `@ManyToMany` → `@ManyToOne(() => Order, (o) => o.items, { nullable: false })` + `@JoinColumn({ name: 'orderId' })` + объект `order: Relation<Order>`; `@Column() orderId`.
- [ ] `productId`: связь ведёт на `Order`, должна на `Product`; тот же шаблон с `@JoinColumn({ name: 'productId' })` и объектом `product`.
- [ ] `@Entity()` без имени → `@Entity('order_items')`.
- [ ] Убрать неиспользуемые импорты (`ManyToMany`, `User`).
- [ ] Цена в позиции — снимок цены на момент заказа, оставить.

## `product.entity.ts` (не тронут)

- [ ] `sellerId`: два поля вместо одного (`seller: Relation<User>` + `@JoinColumn({ name: 'sellerId' })`, `@Column() sellerId`).
- [ ] Убрать `user => user.id`.
- [ ] `@Check('stock>0')` стоит на поле: `@Check` ставится на **класс** и должен быть `"stock" >= 0` (остаток 0 допустим).
- [ ] `@Entity('product')` → `@Entity('products')`.
- [ ] Убрать неиспользуемые импорты.

## `user.entity.ts` и `role-user.enum.ts`

- [ ] `role: string` → `role: UserRole`.
- [ ] `START = 'staff'` → `STAFF = 'staff'` (опечатка в имени).
- [ ] `createdAt` → `@CreateDateColumn()`.
- [ ] `@Entity('user')` → `@Entity('users')`.

## Окружение

- [ ] Папка `src/db/entities ` названа **с пробелом на конце**: переименовать (`git mv "src/db/entities " src/db/entities`) и поправить пути.
- [ ] `src/db/data-source.ts`: логин и пароль `test`, `synchronize: true`, пустые `entities` и `migrations`. Читать настройки из `.env`, поставить `synchronize: false`, указать пути.
- [ ] `autoLoadEntities` видит только entity, зарегистрированные через `TypeOrmModule.forFeature([...])`. `User`, `Order`, `OrderItem` пока никуда не подключены.
- [ ] `app.controller.ts:10`: `getHello()` объявлен как `string`, а `AppService.getHello()` теперь `async`. Вернуть синхронный метод или объявить `Promise<string>`.
- [ ] Ручную таблицу `product` в базе удалить: схема должна создаваться только миграциями.

## Что дальше

1. Исправить пункты выше, добиться чистого `tsc`.
2. `data-source.ts` + скрипт `typeorm` в `package.json`.
3. `pnpm typeorm migration:generate ...` и прочитать SQL до применения.
4. Перевести `ProductsService` с массива на `Repository<Product>`, методы станут `async`.
5. Правила переходов заказа: условный `UPDATE ... WHERE status IN (...)` в транзакции, остаток пополнять только после успешного обновления.
