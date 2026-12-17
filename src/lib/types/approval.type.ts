import type { CreateUserInput } from './user.type';

export interface CreateApprovalInput extends CreateUserInput {
  createdAt: Date;
}

export interface ApprovalType extends CreateApprovalInput {
  id: number;
}
