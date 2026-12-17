import type { ApprovalType } from '#/lib/types/approval.type';
import { getApprovalFn } from '#/server/approvals/approval.function';
import { createFileRoute } from '@tanstack/react-router';
import ApproveMemberComponent from './-admin_component/approve_item';

export const Route = createFileRoute('/_authenticate/admin/approvals')({
  loader: async () => {
    const pending_approvals: ApprovalType[] = await getApprovalFn();
    return { pending_approvals };
  },
  component: RouteComponent,
  errorComponent: ({ error }) => {
    return (
      <div className="p-6 ">
        <h2 className="text-3xl text-red-600">Failed to load approvals</h2>
        <p>
          {error instanceof Error
            ? error.message
            : 'Error occurred while fetching approvals. make sure you have permission to get this data.'}
        </p>
      </div>
    );
  },
});

function RouteComponent() {
  const { pending_approvals } = Route.useLoaderData();
  return (
    <div>
      Hello "/_authenticate/admin/approvals"!
      {pending_approvals.map((approval, index) => (
        <ApproveMemberComponent approve_item={approval} key={index} />
      ))}
    </div>
  );
}
