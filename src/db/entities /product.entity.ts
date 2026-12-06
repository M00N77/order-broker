import {Check, Column, Entity, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn} from "typeorm";
import {User} from "./user.entity.js";

@Entity('product')
export class Product {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    price: number;

    @Column()
    @Check('stock>0')
    stock: number;

    @Column()
    @ManyToOne(()=>User, user=>user.id)
    sellerId:number;
}