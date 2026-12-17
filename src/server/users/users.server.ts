// src/server/users.server.ts

import { prisma } from '#/db';
import type { CreateUserInput, UserType } from '#/lib/types/user.type';
// import { db } from '../../prisma/db';

export async function getUsers() {
  const users = await prisma.user.findMany();
  return users as UserType[];
}

export async function createUser(data: CreateUserInput) {
  const newUser = await prisma.user.create({
    data,
  });
  return newUser;
}

export async function checkAdminExists() {
  const admin = await prisma.user.findFirst({
    where: {
      role: 'admin',
    },
  });
  console.log('Admin check:', admin);
  const adminExists = Boolean(admin);
  console.log('Admin exists:', adminExists);
  return adminExists;
}
