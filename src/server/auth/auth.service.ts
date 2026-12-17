import { prisma } from '#/db';
import type { CreateSessionType } from '#/lib/types/session.type';

export const findUserByEmail = async (email: string) => {
  const user = await prisma.user.findFirst({
    where: { email: email },
  });
  return user;
};

export async function findUserByUsername(username: string) {
  const user = await prisma.user.findFirst({
    where: {
      username: username,
    },
  });
  return user;
}

export const findUserById = async (id: number) => {
  const user = await prisma.user.findUnique({
    where: {
      id: id,
    },
  });
  return user;
};

export const createSessionRecord = async (
  createSessionData: CreateSessionType,
) => {
  const newSession = await prisma.session.create({
    data: createSessionData,
  });
  return newSession;
};

export const findSessionByToken = async (token_hash: string) => {
  const token_session = await prisma.session.findFirst({
    where: {
      tokenHash: token_hash,
    },
  });
  return token_session;
};

export const deleteSessionRecord = async (token_hash: string) => {
  const delete_session = await prisma.session.delete({
    where: {
      tokenHash: token_hash,
    },
  });
  return delete_session;
};
