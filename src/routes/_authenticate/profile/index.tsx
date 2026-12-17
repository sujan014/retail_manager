import { getUserProfileFn } from '#/server/users/users.function';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_authenticate/profile/')({
  loader: async () => {
    const profile = await getUserProfileFn();
    return { user: profile.user };
  },
  component: RouteProfileComponent,
});

function RouteProfileComponent() {
  const { user } = Route.useLoaderData();

  return (
    <div>
      <div className="bg-[#444444] p-5 mt-4 rounded-xl">
        <table>
          <tbody>
            <tr className="hover:bg-[#1f1f1f]">
              <td className="min-w-36 pl-4">Id</td>
              <td className="min-w-36 ">{user.id}</td>
            </tr>
            <tr className="hover:bg-[#1f1f1f]">
              <td className="min-w-20 pl-4">Name</td>
              <td className="">{user.name}</td>
            </tr>
            <tr className="hover:bg-[#1f1f1f]">
              <td className="min-w-20 pl-4">Email</td>
              <td className="">{user.email}</td>
            </tr>
            <tr className="hover:bg-[#1f1f1f]">
              <td className="min-w-20 pl-4">Username</td>
              <td className="">{user.username}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
