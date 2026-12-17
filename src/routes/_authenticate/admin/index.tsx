import { createFileRoute } from '@tanstack/react-router';
import { UnauthorizedAccess } from '../-unauthorized';

export const Route = createFileRoute('/_authenticate/admin/')({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello to admin main page!</div>;
}
