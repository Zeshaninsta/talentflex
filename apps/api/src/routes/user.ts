import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify'
import { PrismaClient, User, Role } from '@prisma/client'
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import dotenv from "dotenv";

dotenv.config();
const prisma = new PrismaClient()
const JWT_SECRET = process.env.JWT_SECRET!;

export async function userRoutes(app: FastifyInstance) {
  // Get all users
  app.get('/users', async (request: FastifyRequest, reply: FastifyReply) => {
    const users: User[] = await prisma.user.findMany()
    reply.send(users)
  })

  // Get user by ID
  app.get('/users/:id', async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const { id } = request.params
    const user = await prisma.user.findUnique({ where: { id: id } })
    if (!user) return reply.status(404).send({ message: 'User not found' })
    reply.send(user)
  })

  // Create a new user
  app.post('/users', async (request: FastifyRequest<{ Body: { name: string; email: string;  role: Role; password:string;} }>, reply: FastifyReply) => {
    const { name, email, role, password } = request.body
    const saltRounds = 10
    const hashedpassword = await bcrypt.hash(password, saltRounds)
    // const checkpassword = await bcrypt.compareSync(normalpassword, hashedpassword)
    const newUser = await prisma.user.create({ data: { name, email, role, password: hashedpassword } })
    
    const token = jwt.sign(
      { id: newUser.id, email: newUser.email },
      JWT_SECRET,
      { expiresIn: "12h" } 
    );
     reply.send({
      message: "account created sucessfully",
      token,
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        role: newUser.role
      },
    }).status(201);
  })

  // Login User
  app.post('/users/login', async (request: FastifyRequest<{ Body: { email: string; password:string;} }>, reply: FastifyReply) => {
    const data = request.body
    const User = await prisma.user.findUnique( { where: { email:data.email }})
    if (!User) return reply.status(404).send({ message: 'User is not Found' })
      const isCheckPassword = await bcrypt.compareSync(data.password, User.password )
    if(!isCheckPassword)
       return reply.status(401).send({ message: "Username or password is incorrect" });

    const token = jwt.sign(
      { id: User.id, email: User.email },
      JWT_SECRET,
      { expiresIn: "12h" } 
    );
     reply.send({
      message: "Login successful",
      token,
      user: {
        id: User.id,
        email: User.email,
        name: User.name,
      },
    });
  })

  // Update user
  app.put('/users/:id', async (request: FastifyRequest<{ Params: { id: string }, Body: { name?: string; email?: string } }>, reply: FastifyReply) => {
    const { id } = request.params
    const { name, email } = request.body
    const updatedUser = await prisma.user.update({
      where: { id: id },
      data: { name, email },
    })
    reply.send(updatedUser)
  })

  // Delete user
  app.delete('/users/:id', async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const { id } = request.params
    await prisma.user.delete({ where: { id: id } })
    reply.send({ message: 'User deleted' })
  })
}
