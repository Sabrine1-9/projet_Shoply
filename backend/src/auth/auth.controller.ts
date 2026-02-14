import { Controller, Post, Body, BadRequestException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService } from 'src/users/users.service';
import { user } from 'src/users/user.entity';
import { UnauthorizedException } from '@nestjs/common';

@Controller('auth')
export class AuthController {
  constructor(
    //on inject UsersService et AuthService pour les utiliser dans le controller.
    private readonly usersService: UsersService,
    private readonly authservice: AuthService,
  ) {}

  @Post('register')
  async register(@Body() userData: Partial<user>) {
    // partial dit que toutes les propriétés sont optionnelles meme si le front envoie que email et pass sans id,name...t6yhu6tgfbh njm,c
    try {
      const newUser = await this.usersService.create(userData);
      //retirer mot de passe avant de renvoyer
      const { password: _, ...result } = newUser;
      return result;
    } catch (err) {
      //Gestion des emails deja exist
      throw new BadRequestException(err.message);
    }
  }

  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    const user = await this.authservice.validateuser(body.email, body.password);
    if (!user) {
      throw new UnauthorizedException('Email ou mot de passe incorrect');
    }
    return this.authservice.login(user);
  }
}
