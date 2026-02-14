import { Entity, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { user } from 'src/users/user.entity';
import { Product } from 'src/products/products.entity';

@Entity()
export class Favorite {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => user, (user) => user.favorites, { onDelete: 'CASCADE' })
  user: user;

  @ManyToOne(() => Product, (product) => product.favorites, {
    onDelete: 'CASCADE',
  })
  product: Product;
}
