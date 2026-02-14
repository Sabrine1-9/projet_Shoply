import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, CreateDateColumn } from 'typeorm';
import { user } from 'src/users/user.entity';

@Entity()
export class order {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => user, (u) => u.id)
  user: user;

  @Column('json')
  items: {
    productId: number;
    name: string;
    price: number;
    quantity: number;
    size?: string;
  }[];

  @Column('decimal')
  total: number;

 
  // ===== INFOS CLIENT (IMPORTANT POUR LE REÇU) =====

  @Column({ type: 'varchar', nullable: false, default: '' }) // ou 'Unknown'
customerName: string;
 
@Column({ type: 'varchar', nullable: false, default: '' })
email: string;

@Column({ type: 'varchar', nullable: false, default: '' })
phone: string;
  @Column({ type: 'varchar', nullable: false, default: '' })
address: string;

 @Column({ type: 'varchar', nullable: false, default: '' })
city: string;

 @Column({ type: 'varchar', nullable: false, default: 'cash' })
paymentMethod: string;
   @CreateDateColumn()
  createdAt: Date;
}
