import{Product } from"src/products/products.entity";
import { user } from "src/users/user.entity";
import { Entity,PrimaryGeneratedColumn, Column,ManyToOne} from "typeorm";


@Entity()
export class Review{
@PrimaryGeneratedColumn()
    id: number;

@Column()
comment: string;

@Column({type: "int" ,default :5})
rating: number;


@ManyToOne( ()=> user, user => user.id,{onDelete:"CASCADE"})
user:user;

@ManyToOne(()=> Product,product =>product.id, { onDelete: "CASCADE"})
product:Product;

}




