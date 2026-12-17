import type { ApprovalType } from '#/lib/types/approval.type';
import {
  createMemberFn,
  rejectMemberFn,
} from '#/server/approvals/approval.function';
import { useState } from 'react';

export default function ApproveMemberComponent({
  approve_item,
}: {
  approve_item: ApprovalType;
}) {
  const [approve_reject, setApprove_reject] = useState<Boolean | null>(null);
  const [errmsg, setErrmsg] = useState('');

  const handleApprove = async () => {
    const new_approve = await createMemberFn({ data: approve_item });
    console.log(new_approve);
    if (new_approve.success) {
      setApprove_reject(true);
    } else {
      setErrmsg(new_approve.message);
    }
  };

  const handleReject = async () => {
    const new_reject = await rejectMemberFn({ data: approve_item });
    console.log('New reject status', new_reject.success);
    if (new_reject.success) {
      setApprove_reject(false);
    } else {
      setErrmsg(new_reject.message);
    }
  };

  return (
    <div className="w-[80vw] border border-[#cecece] mb-1">
      <div className="flex justify-evenly items-center gap-x-10 my-2 ">
        <p>{approve_item.name}</p>
        <p>{approve_item.email}</p>
        <p>{approve_item.username}</p>
        <p>{approve_item.role}</p>
        <p>{approve_item.createdAt.toLocaleDateString()}</p>
        <button
          className="w-[100px] bg-blue-500 rounded-full cursor-pointer"
          onClick={handleApprove}
        >
          Approve
        </button>
        <button
          className="w-[100px] border border-blue-500 bg-[#eeeeee] text-blue-500 font-semibold rounded-full cursor-pointer"
          onClick={handleReject}
        >
          Reject
        </button>
        {approve_reject !== null
          ? approve_reject
            ? 'Approved'
            : 'Rejected'
          : null}
      </div>
      <p className="w-full h-full bg-white text-red-500 text-center">
        {errmsg}
      </p>
    </div>
  );
}
