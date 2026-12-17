import { createMiddleware } from '@tanstack/react-start';
import { authMiddleware } from './authMiddleware';

export const memberAuthorizeMiddleware = createMiddleware({ type: 'function' })
  .middleware([authMiddleware])
  .server(async ({ next, context }) => {
    const current_user = context.user;
    if (current_user.role === 'user') {
      throw new Error('Unauthorized server access prohibited.');
    }

    return next();
  });
