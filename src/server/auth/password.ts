import '@tanstack/react-start/server-only';
import argon2 from 'argon2';

export async function hashPassword(password: string) {
  console.log('****** Hashing Op Started *******');
  return await argon2.hash(password);
}

export async function verifyPassword(hashedPassword: string, password: string) {
  const verify: boolean = await argon2.verify(hashedPassword, password);
  return verify;
}
