import {
  Check,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
import { Order } from './order.entity.js';
import { Product } from './product.entity.js';

@Entity('order_items')
@Unique(['orderId', 'productId'])
@Check('"quantity" > 0')
export class OrderItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'current_price', nullable: false })
  currentPrice: number;

  @Column({ nullable: false })
  quantity: number;

  @ManyToOne(() => Order, (order) => order.items)
  @JoinColumn({ name: 'order_id' })
  order: Order;

  @Column({ name: 'order_id', nullable: false })
  orderId: number;

  @ManyToOne(() => Product)
  @JoinColumn({ name: 'product_id' })
  product: Product;

  @Column({ name: 'product_id', nullable: false })
  productId: number;
}
