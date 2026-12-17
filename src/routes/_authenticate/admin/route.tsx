import { createFileRoute, Outlet } from '@tanstack/react-router';
import { UnauthorizedAccess } from '../-unauthorized';
import AdminNav from './-admin_component/navbar';

export const Route = createFileRoute('/_authenticate/admin')({
  beforeLoad: async ({ context }) => {
    const admin = context.user;
    if (admin.role !== 'admin') {
      throw new Error('Unauthorized access!');
    }
    return { admin };
  },
  errorComponent: UnauthorizedAccess,
  component: RouteComponent,
});

function RouteComponent() {
  const { admin } = Route.useRouteContext();

  return (
    <div>
      <AdminNav />
      <Outlet />
    </div>
  );
}
