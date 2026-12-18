
import {
  Injectable,
  UnauthorizedException,
  OnModuleInit,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';

import { DataSource, IsNull } from 'typeorm';

import { UsersService } from '../users/users.service.js';

import { PasswordService } from './passwordService/password.service.js';

import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';

import { AuthSession } from './entities/auth-session.entity.js';

import { randomBytes } from 'node:crypto';

@Injectable()
export class AuthService implements OnModuleInit {
  private dummyHash!: string;

  constructor(
    private readonly usersService: UsersService,
    private readonly passwordService: PasswordService,
    private readonly jwtService: JwtService,
    private readonly dataSource: DataSource,
  ) {}

  // Executado durante a inicialização do módulo
  async onModuleInit(): Promise<void> {
    this.dummyHash = await this.passwordService.hash(
      randomBytes(32).toString('hex'),
    );
  }

  // ==========================================
  // REGISTER
  // ==========================================

  async register(dto: RegisterDto) {
    const passwordHash =
      await this.passwordService.hash(dto.password);

    const user = await this.usersService.create({
      name: dto.name,
      email: dto.email,
      passwordHash,
    });

    return {
      id: user.id,
      name: user.name,
      email: user.email,
    };
  }

  
  
async login(dto: LoginDto) {
  const user =
    await this.usersService.findByEmailWithPassword(
      dto.email,
    );

  const passwordIsValid =
    await this.passwordService.verify(
      dto.password,
      user?.passwordHash ?? this.dummyHash,
    );

  if (
    !user ||
    !passwordIsValid ||
    !user.isActive
  ) {
    throw new UnauthorizedException(
      'Credenciais inválidas',
    );
  }

  return this.dataSource.transaction(
    async (manager) => {
      const repository =
        manager.getRepository(AuthSession);

      const session = repository.create({
        userId: user.id,

        expiresAt: new Date(
          Date.now() +
            30 * 24 * 60 * 60 * 1000,
        ),

        revokedAt: null,
      });

      const savedSession =
        await repository.save(session);

      const accessToken =
        await this.jwtService.signAsync({
          sub: user.id,
          sid: savedSession.id,
        });

      return {
        accessToken,
        tokenType: 'Bearer',
        expiresIn: 900,
      };
    },
  );
}


  async me(userId: string) {
    const user =
      await this.usersService.findById(userId);

    if (!user || !user.isActive) {
      throw new UnauthorizedException();
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
    };
  }


  async logout(
    userId: string,
    sessionId: string,
  ): Promise<void> {
    const repository =
      this.dataSource.getRepository(AuthSession);

    await repository.update(
      {
        id: sessionId,
        userId,
        revokedAt: IsNull(),
      },
      {
        revokedAt: new Date(),
      },
    );
  }


  async logoutAll(
    userId: string,
  ): Promise<void> {
    const repository =
      this.dataSource.getRepository(AuthSession);

    await repository.update(
      {
        userId,
        revokedAt: IsNull(),
      },
      {
        revokedAt: new Date(),
      },
    );
  }
}
