import {
    Column,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    Relation,

} from "typeorm";
import {User} from "./user.entity.js";
import {OrderStatus} from "./order-status.enum.js";


@Entity('order')
export class Order {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;


    @ManyToOne(()=>User,user=>user.id)
    @JoinColumn({name:'sellerId'})
    seller:Relation<User>;
    @Column()
    sellerId: number;

    @Column()
    @ManyToOne(() => User)
    buyerId: number;

    @Column({type:'enum',enum:OrderStatus,default:OrderStatus.CREATED})
    status: string

    @Column()
    createdAt: Date;
}