export interface CreateSessionType {
  tokenHash: string;
  userId: number;
  expiresAt: Date;
}

export interface SessionType {
  id: string;
  tokenHash: string;
  userId: number;
  expiresAt: Date;
  createdAt: Date;
}
