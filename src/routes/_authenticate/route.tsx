import { authenticateUserFn } from '#/server/auth/auth.function';
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import { AuthNavBar } from './-authNavBar';

export const Route = createFileRoute('/_authenticate')({
  beforeLoad: async () => {
    try {
      const { user } = await authenticateUserFn();

      console.log('Auth user:', user);
      if (!user) {
        throw redirect({
          to: '/login',
        });
      }
      return { user };
    } catch (error) {
      console.log('\n-----------------------------------------\n');
      console.log(
        error instanceof Error ? error.message : 'Authentication fail.',
      );
      console.log('\n-----------------------------------------\n');
      throw redirect({
        to: '/login',
      });
    }
  },
  component: AuthLayout,
  notFoundComponent: () => <div>Route component not found</div>,
});

function AuthLayout() {
  return (
    <div>
      {/* <h1 className="text-2xl">You are authenticated!</h1> */}
      <AuthNavBar />
      <Outlet />
    </div>
  );
}
