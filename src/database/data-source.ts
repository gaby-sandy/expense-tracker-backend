import 'reflect-metadata';
import 'dotenv/config';

import { DataSource } from 'typeorm';
import Joi from 'joi';

import { createDatabaseOptions } from './database.config.js';

const schema = Joi.object({
  DB_HOST: Joi.string().required(),

  DB_PORT: Joi.number()
    .integer()
    .min(1)
    .max(65535)
    .required(),

  DB_USERNAME: Joi.string().required(),
  DB_PASSWORD: Joi.string().required(),
  DB_DATABASE: Joi.string().required(),
}).unknown(true);

const { error, value } = schema.validate(
  process.env,
);

if (error) {
  throw new Error(
    `Configuração do banco inválida: ${error.message}`,
  );
}

export default new DataSource(
  createDatabaseOptions(value),
);