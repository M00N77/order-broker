import { existsSync } from 'node:fs';
import { DataSource } from 'typeorm';
import { User } from './user.entity.js';
import { Product } from './product.entity.js';
import { Category } from './categories.entity.js';
import { Order } from './order.entity.js';
import { OrderItem } from './order-item.entity.js';

// CLI TypeORM запускается вне Nest, поэтому .env читаем сами.
// В проде переменные приходят из окружения, файла может не быть.
if (existsSync('.env')) process.loadEnvFile();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: false,
  logging: true,
  entities: [User, Product, Category, Order, OrderItem],
  subscribers: [],
  migrations: ['src/db/migrations/*.ts'],
});
