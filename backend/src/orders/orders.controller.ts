import { Controller, Post, Body, Get, Query,Param } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private ordersService: OrdersService) {}

  //creer une cmmmnd

  @Post()
  async createOrder(@Body() body) {
    return this.ordersService.createorder({
     userId:body.userId,
   
      items: body.items,

      total: body.total,

      customerName: body.customerName,

      email: body.email,

      phone: body.phone,

      address: body.address,

      city: body.city,

      paymentMethod: body.paymentMethod,
    })
      
  }
  //voir commande utilisateur

  @Get()
  async getOrders(@Query('userId') userId: number) {
    return this.ordersService.getUserOrders(userId);
  }
  //voir cmmnd pour recu
  @Get(':id')
  async getorderById(@Param('id') id:number){
    return this.ordersService.getOrderById(id);
  }
}
