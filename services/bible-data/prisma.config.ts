import path from 'node:path';
import { defineConfig } from 'prisma/config';
import { PrismaPg } from '@prisma/adapter-pg';

export default defineConfig({
  schema: path.join('prisma', 'schema.prisma'),
  migrate: {
    datasource: {
      url: process.env.DATABASE_URL,
    },
    adapter(env) {
      return new PrismaPg({ connectionString: env.DATABASE_URL });
    },
  },
});
