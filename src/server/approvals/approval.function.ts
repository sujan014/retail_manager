import type {
  ApprovalType,
  CreateApprovalInput,
} from '#/lib/types/approval.type';
import { createServerFn } from '@tanstack/react-start';
import {
  createApproval,
  getApprovalList,
  rejectMemberApproval,
} from './approval.server';
import { authMiddleware } from '#/middlewares/authMiddleware';
import { adminMiddleware } from '#/middlewares/adminMiddleware';
import type { CreateUserInput } from '#/lib/types/user.type';
import { hashPassword } from '../auth/password';
import { createUser } from '../users/users.server';

export const getApprovalFn = createServerFn({ method: 'GET' })
  .middleware([adminMiddleware]) //.middleware([authMiddleware, adminMiddleware])
  .handler(async ({ context }): Promise<ApprovalType[]> => {
    // `context.user` is available here too
    const approvals = await getApprovalList();
    return approvals;
  });

export const createApprovalFn = createServerFn({ method: 'POST' })
  .validator((approvalData: CreateApprovalInput) => approvalData)
  .handler(async ({ data }) => {
    try {
      const new_approve = await createApproval(data);
      return {
        approve_list: new_approve,
        success: true,
      };
    } catch (error) {
      return {
        message:
          error instanceof Error
            ? error.message
            : 'Could not add data to approval list.',
        success: false,
      };
    }
  });

export const createMemberFn = createServerFn({ method: 'POST' })
  .validator((approveData: ApprovalType) => approveData)
  .handler(async ({ data }) => {
    try {
      const hashed_pw = await hashPassword(data.password);
      const add_member: CreateUserInput = {
        email: data.email,
        username: data.username,
        role: data.role,
        name: data.name,
        password: hashed_pw,
      };

      const new_member = await createUser(add_member);

      //delete this from approval list
      const delete_approval = await rejectMemberApproval(data);

      return {
        new_user: new_member,
        success: true,
      };
    } catch (error) {
      return {
        message:
          error instanceof Error
            ? error.message
            : 'Error occurred during approval of this member.',
        success: false,
      };
    }
  });

export const rejectMemberFn = createServerFn({ method: 'POST' })
  .validator((approveData: ApprovalType) => approveData)
  .handler(async ({ data }) => {
    try {
      // delete rejected data here.
      const reject_member = await rejectMemberApproval(data);
      return {
        success: true,
      };
      // also forcefully delete 1 duplicate data called admin2
    } catch (error) {
      return {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : 'Error encountered. Waiting for internal mitigation.',
      };
    }
  });
