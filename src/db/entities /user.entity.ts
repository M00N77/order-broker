import {Column, Entity, PrimaryGeneratedColumn} from "typeorm";
import {UserRole} from "./role-user.enum.js";

@Entity('user')
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;
    @Column({type:"enum",enum:UserRole,default:UserRole.BUYER})
    role:string;

    @Column()
    createdAt: Date;
}