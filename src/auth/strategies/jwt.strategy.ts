
import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { DataSource, IsNull, MoreThan } from 'typeorm';
import { isUUID } from 'class-validator';

import { AuthSession } from '../entities/auth-session.entity.js';

interface JwtPayload {
  sub: string;
  sid: string;
  iat: number;
  exp: number;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(
  Strategy,
  'jwt',
) {
  constructor(
    config: ConfigService,
    private readonly db: DataSource,
  ) {
    super({
      jwtFromRequest:
        ExtractJwt.fromAuthHeaderAsBearerToken(),

      secretOrKey:
        config.getOrThrow<string>('JWT_SECRET'),

      algorithms: ['HS256'],

      issuer: 'expense-tracker-api',

      audience: 'expense-tracker-app',

      ignoreExpiration: false,
    });
  }

  async validate(payload: JwtPayload) {
    // Valida as informações presentes no token
    if (
      !payload ||
      typeof payload.sub !== 'string' ||
      typeof payload.sid !== 'string' ||
      !isUUID(payload.sub) ||
      !isUUID(payload.sid) ||
      !Number.isFinite(payload.exp)
    ) {
      throw new UnauthorizedException(
        'Token inválido',
      );
    }

    // Verifica se a sessão continua ativa
    const session = await this.db
      .getRepository(AuthSession)
      .findOne({
        where: {
          id: payload.sid,
          userId: payload.sub,
          revokedAt: IsNull(),
          expiresAt: MoreThan(new Date()),
          user: {
            isActive: true,
          },
        },
      });

    if (!session) {
      throw new UnauthorizedException(
        'Sessão inválida ou expirada',
      );
    }

    // O Passport armazena este objeto em request.user
    return {
      userId: session.userId,
      sessionId: session.id,
    };
  }
}
