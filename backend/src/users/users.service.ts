import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { user } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(user)
    private userRepository: Repository<user>,
  ) {}
  //obtenir tous les utilisateurs
  findAll(): Promise<user[]> {
    return this.userRepository.find();
  }
  //Creer un nouvel utilisateur
  async create(userData: Partial<user>): Promise<user> {
    const existingUser = await this.userRepository.findOne({
      where: { email: userData.email },
    });
    if (existingUser) {
      throw new Error('Email already exists');
    }

    //creer user
    const newuser = this.userRepository.create({
      ...userData,
    });
    return this.userRepository.save(newuser);
  }
  // touver user
  async findByEmail(email: string): Promise<user | null> {
    return await this.userRepository.findOne({
      where: { email },
    });
  }
  async findById(id: number): Promise<user | null> {
    return await this.userRepository.findOne({
      where: { id },
    });
  }
}
