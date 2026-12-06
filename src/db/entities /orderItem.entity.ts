import {Column, Entity, ManyToMany, ManyToOne, PrimaryGeneratedColumn} from "typeorm";
import {Order} from "./order.entity.js";
import {User} from "./user.entity.js";

@Entity()
export class OrderItem {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    @ManyToOne(() => Order, {nullable:false})
    orderId: number;

    @Column()
    @ManyToOne(()=>Order,{nullable:false})
    productId: number;

    @Column()
    quantity: number;

    @Column()
    price: number;

}