import type { PurchaseType } from './purchase.type';
import type { SessionType } from './session.type';

export interface CreateUserInput {
  email: string;
  username: string;
  role: string;
  name: string;
  password: string;
}

// roles: admin, supervisor, manager, customer support, user

export interface UserType extends CreateUserInput {
  id: number;
  createdAt: Date;
  purchases: PurchaseType[];
  sessions: SessionType[];
}
