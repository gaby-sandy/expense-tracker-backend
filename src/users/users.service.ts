
import {
  Injectable,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import {
  Repository,
  QueryFailedError,
} from 'typeorm';

import { User } from './entities/user.entity.js';

interface CreateUserData {
  name: string;
  email: string;
  passwordHash: string;
}

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly repository: Repository<User>,
  ) {}

  async create(
    data: CreateUserData,
  ): Promise<User> {
    const user = this.repository.create({
      name: data.name,
      email: data.email,
      passwordHash: data.passwordHash,
    });

    try {
      return await this.repository.save(user);
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        error.driverError?.code === '23505'
      ) {
        throw new ConflictException(
          'Não foi possível realizar o cadastro',
        );
      }

      throw error;
    }
  }

  async findById(
    id: string,
  ): Promise<User | null> {
    return this.repository.findOneBy({
      id,
    });
  }

  async findByEmailWithPassword(
    email: string,
  ): Promise<User | null> {
    return this.repository
      .createQueryBuilder('user')
      .addSelect('user.passwordHash')
      .where('user.email = :email', {
        email,
      })
      .getOne();
  }
}
