import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify'
import { PrismaClient, User, Role } from '@prisma/client'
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
      JWT_ACCESS_SECRET,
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
  const { email, password } = request.body;
  const User = await prisma.user.findUnique({ where: { email } });

  if (!User) return reply.status(404).send({ message: 'User not found' });
  const isPasswordCorrect = bcrypt.compareSync(password, User.password);
  if (!isPasswordCorrect) return reply.status(401).send({ message: 'Invalid credentials' });

  const { accessToken, refreshToken } = generateTokens({ email });

  // Role cookie (readable)
  const roleCookie = jwt.sign(
    { id: User.id, email: User.email, role: User.role, name: User.name},
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  reply
    .setCookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    })
    .setCookie("userInfo", roleCookie, {
      httpOnly: false, // frontend can read
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    })
    .send({ accessToken, message: 'Login successful' });
});


// Logout User
app.post("/users/logout",async (request: FastifyRequest, reply: FastifyReply) => {
    // Clear both cookies
    reply
      .clearCookie("refreshToken", {
        path: "/",
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      })
      .clearCookie("userInfo", {
        path: "/",
        httpOnly: false,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      })
      .send({ message: "Logout successful" });
  }
);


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
