import { Favorite } from 'src/favorites/favorites.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column('decimal')
  price: number;

  @Column()
  category: string;

  @Column()
  image: string;

  @Column('text', { array: true, nullable: true })
  images: string[];

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  longdescription: string;

  @OneToMany(() => Favorite, (fav) => fav.product)
  favorites: Favorite[];
}
