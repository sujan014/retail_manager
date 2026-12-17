import { createMiddleware } from '@tanstack/react-start';
import { authMiddleware } from './authMiddleware';

export const adminMiddleware = createMiddleware({
  type: 'function',
})
  .middleware([authMiddleware])
  .server(async ({ next, context }) => {
    const user = context.user;

    if (user.role !== 'admin') {
      throw new Error('Admin access denied.');
    }

    const result = await next({
      context: {
        user,
        message: 'Authorized admin',
      },
    });
    return result;
  });
