import dotenv from 'dotenv';
import path from 'path';

// Set NODE_ENV
process.env.NODE_ENV = process.env.NODE_ENV || 'development';

// Resolve .env path correctly (works in Codespaces, local, Docker)
const envPath = path.resolve(process.cwd(), '.env');

const envFound = dotenv.config({ path: envPath });
if (envFound.error) {
  throw new Error(`⚠️ Couldn't find .env file at ${envPath} ⚠️`);
}

export default {
  port: parseInt(process.env.PORT as string, 10),

  databaseURL: process.env.MONGODB_URI,

  jwtSecret: process.env.JWT_SECRET,
  jwtAlgorithm: process.env.JWT_ALGO,

  logs: {
    level: process.env.LOG_LEVEL || 'debug',
  },

  agenda: {
    dbCollection: process.env.AGENDA_DB_COLLECTION,
    pooltime: process.env.AGENDA_POOL_TIME,
    concurrency: process.env.AGENDA_CONCURRENCY
      ? parseInt(process.env.AGENDA_CONCURRENCY, 10)
      : undefined,
  },

  agendash: {
    user: 'agendash',
    password: '123456',
  },

  api: {
    prefix: '/api',
  },

  emails: {
    apiKey: process.env.MAILGUN_API_KEY,
    apiUsername: process.env.MAILGUN_USERNAME,
    domain: process.env.MAILGUN_DOMAIN,
  },
};
