import {
  Controller,
  Post,
  Delete,
  Get,
  Body,
  Query,
  Param,
} from '@nestjs/common';
import { FavoritesService } from './favorites.service';
import { UsersService } from 'src/users/users.service';

@Controller('favorites')
export class FavoritesController {
  constructor(
    private favoritesService: FavoritesService,
    private usersService: UsersService,
  ) {}

  @Post()
  async addFavorite(@Body() body: { userId: number; productId: number }) {
    const userobj = await this.usersService.findById(body.userId);
    if (!userobj) throw new Error('Utilisateur non trouve');
    return this.favoritesService.addFavorite(userobj, body.productId);
  }

  @Delete()
  async removeFavorite(@Body() body: { userId: number; productId: number }) {
    const userobj = await this.usersService.findById(body.userId);
    if (!userobj) throw new Error('Utilisateur non trouve');
    return this.favoritesService.removeFavorite(userobj, body.productId);
  }

  @Get()
  async getFavorites(@Query('userId') userId: number) {
    const userobj = await this.usersService.findById(userId);
    if (!userobj) throw new Error('Utilisateur non trouve');
    return this.favoritesService.getUserFavorites(userobj);
  }
  @Get('user/:userId')
  async getUserFavoritesById(@Param('userId') userId: number) {
    const user = await this.usersService.findById(userId);
    if (!user) throw new Error('Utilisateur non trouve');
    return this.favoritesService.getUserFavorites(user);
  }
}
