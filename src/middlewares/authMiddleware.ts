import { findUserById } from '#/server/auth/auth.service';
import { getSessionFromRequest } from '#/server/auth/session';
import { createMiddleware } from '@tanstack/react-start';
import { getRequest } from '@tanstack/react-start/server';

export const authMiddleware = createMiddleware({ type: 'function' }).server(
  async ({ next }) => {
    const request = getRequest();
    const session = await getSessionFromRequest(request);

    if (!session) {
      throw new Error('Access unauthorized.');
    }
    const user = await findUserById(session.userId);
    if (!user) {
      throw new Error('This user does not exist.');
    }    

    return next({
      context: {
        user: user,
        message: 'User authenticated.',
      },
    });
  },
);
