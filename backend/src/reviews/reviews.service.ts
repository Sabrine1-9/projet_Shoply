import { Injectable,NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './reviews.entity';
import { user } from 'src/users/user.entity';
import { Product } from 'src/products/products.entity';

@Injectable()
export class ReviewsService {
    constructor(
        @InjectRepository(Review)
        private reviewRepository:Repository<Review>,
    ){}
    //ajout comment
    async createReview(
        comment: string,
        rating: number,
        user:user,
        product: Product,
    ){
        const review = this.reviewRepository.create({
            comment,
            rating ,
            user,
            product,
        });
        return this.reviewRepository.save(review);
    }
//recuperer
async getReviewsByProduct(productId:number){
    return this.reviewRepository.find({
        where:{product:{id:productId}},
        relations:['user'],
        order:{id:'DESC'},
    });
}
async getReviewsByUser(userId: number) {
    return this.reviewRepository.find({
        where: { user: { id: userId } },
        relations: ['user', 'product'],
         order: { id: 'DESC' },
    });
}


  // Supprimer un commentaire
  async deleteReview(id: number) {
    const result = await this.reviewRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Commentaire avec id ${id} introuvable`);
    }
    return { message: 'Commentaire supprimé avec succès' };
  }
}
