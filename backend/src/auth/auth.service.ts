import { Injectable } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService, 
    private jwtService: JwtService, // générer et vérifier des JWT
  ) {}

  // ===== VALIDATE USER =====
  async validateuser(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);

    if (user && user.password === password) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  // ===== LOGIN =====
  async login(user: any) {
    const payload = { email: user.email, sub: user.id ,role: user.role};
    return {
      access_token: this.jwtService.sign(payload),
      user, // JWT pour le front
    };
  }
}
