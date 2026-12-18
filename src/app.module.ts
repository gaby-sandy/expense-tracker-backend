import { Module } from '@nestjs/common';

import { APP_GUARD } from '@nestjs/core';

import {
  ThrottlerModule,
  ThrottlerGuard,
} from '@nestjs/throttler';

import {
  ConfigModule,
  ConfigService,
} from '@nestjs/config';

import { TypeOrmModule } from '@nestjs/typeorm';

import Joi from 'joi';

import { ExpensesModule } from './expenses/expenses.module.js';

import { createDatabaseOptions } from './database/database.config.js';
import { UsersModule } from './users/users.module.js';
import { AuthModule } from './auth/auth.module.js';
import { CardsModule } from './cards/cards.module.js';
import { TransactionsModule } from './transactions/transactions.module.js';
import { OpenFinanceModule } from './open-finance/open-finance.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,

      validationSchema: Joi.object({
        NODE_ENV: Joi.string()
          .valid(
            'development',
            'production',
            'test',
          )
          .default('development'),

        PORT: Joi.number()
          .integer()
          .min(1)
          .max(65535)
          .default(3000),

        DB_HOST: Joi.string().required(),

        DB_PORT: Joi.number()
          .integer()
          .min(1)
          .max(65535)
          .required(),

        DB_USERNAME: Joi.string().required(),

        DB_PASSWORD: Joi.string().required(),

        DB_DATABASE: Joi.string().required(),
      }),
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],

      inject: [ConfigService],

      useFactory: (
        config: ConfigService,
      ) =>
        createDatabaseOptions({
          DB_HOST:
            config.getOrThrow<string>('DB_HOST'),

          DB_PORT:
            config.getOrThrow<number>('DB_PORT'),

          DB_USERNAME:
            config.getOrThrow<string>('DB_USERNAME'),

          DB_PASSWORD:
            config.getOrThrow<string>('DB_PASSWORD'),

          DB_DATABASE:
            config.getOrThrow<string>('DB_DATABASE'),
        }),
    }),

    ExpensesModule,

    UsersModule,

    AuthModule,

    CardsModule,

    TransactionsModule,

    OpenFinanceModule,

    ThrottlerModule.forRoot([
  {
    name: 'default',
    ttl: 60000,
    limit: 100,
  },
]),
  ],
})
export class AppModule {}