import type { CreateUserInput } from '#/lib/types/user.type';
import { createServerFn } from '@tanstack/react-start';
import { hashPassword, verifyPassword } from './password';
import { checkAdminExists, createUser } from '../users/users.server';
import {
  findUserByEmail,
  findUserById,
  findUserByUsername,
} from './auth.service';
import { createSession, destroySession, getSession } from './session';
import { loginSchema } from '#/lib/schemas';
import { authMiddleware } from '#/middlewares/authMiddleware';
import type { CreateApprovalInput } from '#/lib/types/approval.type';
import { createApproval } from '../approvals/approval.server';

export const registerStoreFn = createServerFn({ method: 'POST' })
  .validator((userData: CreateUserInput) => userData)
  .handler(async ({ data }) => {
    try {
      // 1. check if email already registered
      const existingEmail = await findUserByEmail(data.email);
      if (existingEmail) {
        throw new Error('Email already registered. Enter different email.');
      }
      // 2. check if username already taken
      const existing_username = await findUserByUsername(data.username);
      if (existing_username) {
        throw new Error('Username is already taken. Enter different Username.');
      }
      // 3. hash password
      const hashed_pw = await hashPassword(data.password);
      console.log('hashed_pw: ', hashed_pw);

      //role !== 'user'
      // check if admin already exists
      const admin_exists = await checkAdminExists();
      if (admin_exists) {
        console.log('Adding request to approval list.');
        try {
          const approval_data: CreateApprovalInput = {
            ...data,
            createdAt: new Date(),
          };
          const new_approval = await createApproval(approval_data);
          console.log(
            'Your request has been sent. You will be notified once it is processed.',
          );
          return {
            success: true,
            user: new_approval,
          };
        } catch (error) {
          return {
            success: false,
            message:
              error instanceof Error
                ? error.message
                : 'Error encountered when sending your request.',
          };
        }
      } else {
        // admin does not exist. Add the team member directly.
        const new_team_member = {
          ...data,
          password: hashed_pw,
        };
        const add_state = registerUserFn({ data: new_team_member });
        return add_state;
      }
    } catch (error) {
      return {
        message:
          error instanceof Error
            ? error.message
            : 'Unknown error occurred when registering user.',
        success: false,
      };
    }
  });

export const registerUserFn = createServerFn({ method: 'POST' })
  .validator((userData: CreateUserInput) => userData)
  .handler(async ({ data }) => {
    try {
      // 1. check if email already registered
      const existingEmail = await findUserByEmail(data.email);
      if (existingEmail) {
        throw new Error('Email already registered. Enter different email.');
      }
      // 2. check if username already taken
      const existing_username = await findUserByUsername(data.username);
      if (existing_username) {
        throw new Error('Username is already taken. Enter different Username.');
      }
      // 3. hash password
      const hashed_pw = await hashPassword(data.password);
      console.log('hashed_pw: ', hashed_pw);

      // 4. create new user
      const new_user = await createUser({
        email: data.email,
        username: data.username,
        role: data.role,
        name: data.name,
        password: hashed_pw,
      });
      if (!new_user) {
        throw new Error('Error occurred when registering new User.');
      }

      console.log('new user:', new_user);

      // 5. create session
      await createSession(new_user.id);

      return {
        success: true,
        user: new_user,
      };
    } catch (error) {
      return {
        message:
          error instanceof Error
            ? error.message
            : 'Unknown error occurred when registering user.',
        success: false,
      };
    }
  });

export const loginFn = createServerFn({ method: 'POST' })
  .validator(loginSchema)
  .handler(async ({ data }) => {
    console.log('---------------------------------------------');
    console.log('login email and password', data);
    try {
      const user = await findUserByEmail(data.email);

      if (!user) {
        throw new Error(
          'This email has not been registered. Register this email to login with this email.',
        );
      }

      console.log('--------- Matching User -----------\n', user);
      // check stored hashed password with input password
      const isValid = await verifyPassword(user.password, data.password);
      console.log('password valid:', isValid);
      if (!isValid) {
        throw new Error('Invalid password.');
      }

      await createSession(user.id);
      return {
        success: true,
        user: user,
      };
    } catch (error) {
      return {
        message:
          error instanceof Error
            ? error.message
            : 'Unknown error occurred when loging in user.',
        success: false,
      };
    }
  });

export const logoutFn = createServerFn({ method: 'POST' }).handler(async () => {
  await destroySession();
  return { success: true };
});

// Get currently authenticated User
export const getCurrentUserFn = createServerFn({ method: 'POST' }).handler(
  async () => {
    const session = await getSession();

    if (!session) {
      return null;
    }

    const user = await findUserById(session.userId);
    if (!user) {
      return null;
    }

    return user;
  },
);

export const authenticateUserFn = createServerFn({ method: 'GET' })
  .middleware([authMiddleware])
  .handler(async ({ data, context }) => {
    try {
      console.log(context.user);
      return { user: context.user };
    } catch {
      return { user: null };
    }
  });
