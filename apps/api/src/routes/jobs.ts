import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify'
import { PrismaClient, Job, JobType, User } from '@prisma/client'
// import cookie from '@fastify/cookie';
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import dotenv from "dotenv";

dotenv.config();
const prisma = new PrismaClient()
const JWT_ACCESS_SECRET = process.env.JWT_SECRET!;
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET!;

// Utility: Generate Tokens
const generateTokens = (payload: object) => {
  const accessToken = jwt.sign(payload, JWT_ACCESS_SECRET, { expiresIn: "15m" });
  const refreshToken = jwt.sign(payload, JWT_REFRESH_SECRET, { expiresIn: "7d" });
  return { accessToken, refreshToken };
};

export async function JobRoutes(app: FastifyInstance) {
  // Get all Jobs
  app.get('/jobs', async (request: FastifyRequest, reply: FastifyReply) => {
    const Job: Job[] = await prisma.job.findMany()
    reply.send(Job)
  })
  // Get all Jobs by id
  app.get('/jobs/:id', async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const { id } = request.params
    const Job = await prisma.job.findMany({ where: { postedById: id },orderBy: { createdAt: "desc" } })
    reply.send(Job)
  })


  //Create new Jobs

  app.post('/jobs', async (request: FastifyRequest<{ Body: { title: string; description: string; type:JobType; location:string; postedById: string; } }>, reply: FastifyReply) => {
      const { title, description, location, type, postedById } = request.body
      const newJob = await prisma.job.create({ data: { title, description, location, type, postedById  } })
       reply.send({
        message: "Jobs created sucessfully",
       newJob
      }).status(201);
    })
  
}