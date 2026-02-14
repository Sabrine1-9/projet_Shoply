import { Controller, Get, Param, Post, Body,Patch,Delete, ParseIntPipe } from '@nestjs/common';
import { ProductsService } from './products.service';
import { Product } from './products.entity';

@Controller('products')
export class ProductsController {
  constructor(private productsService: ProductsService) {}

  @Get()
  getAll() {
    return this.productsService.findAll();
  }

  @Get(':id')
  getOne(@Param('id',ParseIntPipe) id: number) {
    return this.productsService.findById(id);
  }
  @Post('bulk')
  async createMany(@Body() products: any[]) {
    return this.productsService.createMany(products);
  }
  @Patch(':id')
  update(@Param('id') id:number,@Body() updateData: Partial<Product>){
   return this.productsService.update(+id,updateData);
  }
  @Delete(':id')
  remove(@Param('id') id:number){
    return this.productsService.remove(+id);//+ transformer string en nombre
  }

  
}
