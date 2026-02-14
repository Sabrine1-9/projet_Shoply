import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Favorite } from './favorites.entity';
import { user } from 'src/users/user.entity';
import { Product } from 'src/products/products.entity';

@Injectable()
export class FavoritesService {
  constructor(
    @InjectRepository(Favorite)
    private favoriteRepo: Repository<Favorite>,
  ) {}

  async addFavorite(user: user, productId: number) {
    const existing = await this.favoriteRepo.findOne({
      where: { user: { id: user.id }, product: { id: productId } },
    });
    if (existing) return existing;

    const fav = this.favoriteRepo.create({
      user,
      product: { id: productId } as Product,
    });
    return this.favoriteRepo.save(fav);
  }

  async removeFavorite(user: user, productId: number) {
    const fav = await this.favoriteRepo.findOne({
      where: { user: { id: user.id }, product: { id: productId } },
    });
    if (!fav) return null;
    return this.favoriteRepo.remove(fav);
  }

  async getUserFavorites(user: user) {
    return this.favoriteRepo.find({
      where: { user: { id: user.id } },
      relations: ['product'],
      order: { id: 'DESC' },
    });
  }
}
