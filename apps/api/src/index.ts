// src/index.ts
import Fastify from 'fastify';
import { PrismaClient } from '@prisma/client';
import cors from '@fastify/cors';
import { userRoutes } from './routes/user';

const fastify = Fastify({ logger: true });
fastify.register(cors, {
 origin: true,
})

fastify.register(userRoutes)

const start = async () => {
  try {
    await fastify.listen({ port: 3001 });
    console.log('Server running on http://localhost:3001');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
