import { Controller,Post,Body,Get,Param, NotFoundException,Delete } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { UsersService } from 'src/users/users.service';
import { ProductsService } from 'src/products/products.service';


@Controller('reviews')
export class ReviewsController {
    constructor(
        private readonly reviewsService:ReviewsService,
        private readonly usersService:UsersService,
        private readonly productsService:ProductsService,
    ){}
    //ajout comment 
    @Post()
    async create(@Body() body: any){
        const user=await this.usersService.findById(body.userId);
        if(!user){throw new NotFoundException('Utilisateur introuvable');}
        const product= await this.productsService.findById(body.productId);

        return this.reviewsService.createReview(
            body.comment,
            body.rating,
            user,
            product,
        );
    }
    //recuperer
    @Get('product/:id')
    async getByProduct(@Param('id') id: number){
        return this.reviewsService.getReviewsByProduct(Number(id));
    }
 // reviews.controller.ts
@Post('order/:orderId')
async addReviewsAfterOrder(
  @Param('orderId') orderId: number,
  @Body() reviewsData: { userId: number; productId: number; comment?: string; rating?: number }[],
) {
  const reviews : any[]= [];
  for (const r of reviewsData) {
    const user = await this.usersService.findById(r.userId);
    if (!user) continue;

    const product = await this.productsService.findById(r.productId);
    if (!product) continue;

    // si pas de commentaire ni note, on ignore
    if (!r.comment && !r.rating) continue;

    const review = await this.reviewsService.createReview(
      r.comment || '',
      r.rating || 0,
      user,
      product
    );
    reviews.push(review);
  }
  return reviews;
}
@Get('user/:userId')
async getReviewsByUser(@Param('userId') userId: number) {
    return this.reviewsService.getReviewsByUser(userId);
}
@Delete(':id')
async delete(@Param('id') id: number) {
  return this.reviewsService.deleteReview(id); // deleteReview lance déjà NotFoundException si l'ID n'existe pas
}
    
}
