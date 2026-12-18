
import type { DataSourceOptions } from 'typeorm';

import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { Expense } from '../expenses/entities/expense.entity.js';
import { User } from '../users/entities/user.entity.js';
import { AuthSession } from '../auth/entities/auth-session.entity.js';
import { Card } from '../cards/entites/card.entity.js';
interface DatabaseEnvironment {
  DB_HOST: string;
  DB_PORT: string | number;
  DB_USERNAME: string;
  DB_PASSWORD: string;
  DB_DATABASE: string;
}

export function createDatabaseOptions(
  env: DatabaseEnvironment,
): DataSourceOptions {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = dirname(__filename);

  return {
    type: 'postgres',

    host: env.DB_HOST,
    port: Number(env.DB_PORT),

    username: env.DB_USERNAME,
    password: env.DB_PASSWORD,
    database: env.DB_DATABASE,

    entities: [Expense, User, AuthSession,Card],

    migrations: [
      join(__dirname, 'migrations', '*{.ts,.js}'),
    ],                                                                                      

    migrationsTableName: 'typeorm_migrations',

    synchronize: false,
    migrationsRun: false,
    logging: false,
  };
}
