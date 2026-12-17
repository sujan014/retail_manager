import { prisma } from '#/db';
import type {
  ApprovalType,
  CreateApprovalInput,
} from '#/lib/types/approval.type';

export async function getApprovalList() {
  const approvals = await prisma.approval.findMany();
  return approvals as ApprovalType[];
}

export async function createApproval(
  data: CreateApprovalInput,
): Promise<ApprovalType> {
  const approve = await prisma.approval.create({ data });
  return approve;
}

export async function rejectMemberApproval(
  data: ApprovalType,
): Promise<ApprovalType> {
  const rejected = await prisma.approval.delete({
    where: {
      id: data.id,
    },
  });
  return rejected;
}
