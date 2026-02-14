import { Favorite } from 'src/favorites/favorites.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
@Entity()
export class user {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ default: 'USER' })
  role: string;
  @OneToMany(() => Favorite, (favorite) => favorite.user)
  favorites: Favorite[];
  @Column({ nullable: true })// permet que certains utilisateurs aient null
phone: string;

}
