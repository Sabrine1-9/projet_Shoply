import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { order } from './order.entity';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(order)
    private orderRepository: Repository<order>,
    private usersService: UsersService,
  ) {}
  async createorder(data:any) {
    const user = await this.usersService.findById(data.userId);

    if (!user) {
      throw new Error('User not found');
    }
    const order = this.orderRepository.create({
      user,
      items: data.items,
      total: data.total,
      customerName: data.customerName,
      email:data.email,
      phone:data.phone,
      address:data.address,
      city:data.city,
      paymentMethod:data.paymentMethod,
    });
    return this.orderRepository.save(order);
  }

  async getUserOrders(userId: number) {
    return this.orderRepository.find({
      where: { user: { id: userId } },
      relations: ['user'],
      order: { createdAt: 'DESC' },
    });
  }

  async getOrderById(id:number){
    return this.orderRepository.findOne({
      where:{id},
      relations:['user']
    });
  }
}
