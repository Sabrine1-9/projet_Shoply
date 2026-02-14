import { Module } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { ReviewsController } from './reviews.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Review } from './reviews.entity';
import { UsersModule } from 'src/users/users.module';
import { ProductsModule } from 'src/products/products.module';

@Module({
  imports:[
    TypeOrmModule.forFeature([Review]),
  UsersModule,
  ProductsModule
 ],
  providers: [ReviewsService],
  controllers: [ReviewsController]
})
export class ReviewsModule {}
