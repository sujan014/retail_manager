import { authenticateUserFn, logoutFn } from '#/server/auth/auth.function';
import { createFileRoute, redirect } from '@tanstack/react-router';
import { RouteLoginComponent } from '../../login';
import SearchBar from './-shop_components/searchbar';
import BrowseProducts from './-shop_components/BrowseProducts';

export const Route = createFileRoute('/_authenticate/shop/')({
  beforeLoad: async ({ context }) => {
    const user = context.user;
    console.log('User:', user);
    return { user };
  },
  component: RouteComponent,
  errorComponent: RouteLoginComponent,
});

function RouteComponent() {
  // const { user } = Route.useRouteContext();
  const { user } = Route.useRouteContext();

  return (
    <div>
      <SearchBar />
      <div>Main items loading</div>
      <BrowseProducts />
    </div>
  );
}
