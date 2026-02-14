import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './products.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productRepo: Repository<Product>,
  ) {}

  findAll(): Promise<Product[]> {
    return this.productRepo.find();
  }

  async findById(id: number) {
    const product = await this.productRepo.findOne({ where: { id } });

    if (!product) {
      throw new Error(`Produit ${id} non trouvé`);
    }

    return product;
  }
  async createMany(products: any[]) {
    const entities = this.productRepo.create(products);
    return this.productRepo.save(entities);
  }
  async update(id: number,updateData:Partial<Product>){
    await this.productRepo.update(id,updateData);
    return this.productRepo.findOneBy({id});
  }
  async remove(id:number){
    return this.productRepo.delete(id);
  }
}
