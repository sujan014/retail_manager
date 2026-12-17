import { UserSchema } from '#/lib/schemas';
import type { CreateUserInput } from '#/lib/types/user.type';
import { registerStoreFn } from '#/server/auth/auth.function';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useState } from 'react';

export const Route = createFileRoute('/register_store/')({
  component: RouteComponent,
});

function RouteComponent() {
  return <RegisterStore />;
}

const retail_roles = ['admin', 'supervisor', 'manager', 'customer support'];

function RegisterStore() {
  const [valErrors, setValErrors] = useState({
    email: '',
    username: '',
    role: '',
    name: '',
    password: '',
  });
  const [store_role, setStore_role] = useState(retail_roles[0]);

  const navigate = useNavigate();

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    console.log(formData);

    const userdata: CreateUserInput = {
      email: formData.get('email') as string,
      username: formData.get('username') as string,
      role: store_role,
      name: formData.get('name') as string,
      password: formData.get('password') as string,
    };
    console.log(userdata);

    const zodValidate = UserSchema.safeParse(userdata);
    if (!zodValidate.success) {
      let errmsgs: any = {
        email: '',
        username: '',
        role: '',
        name: '',
        password: '',
      };
      zodValidate.error.issues.forEach((issue, index) => {
        const key = Object.keys(issue);
        const path = issue['path'][0].toString();
        const message = issue['message'];
        console.log(`${path}: ${message}`);
        errmsgs[path] = message;
        console.log(errmsgs);
        setValErrors(errmsgs);
      });

      return;
    }
    try {
      // submit new user registration form here
      const st = await registerStoreFn({ data: userdata });
      console.log('st state check => ', st);
      console.log('register state:', st.success);
      if (!st.success) {
        console.error(st.message);
      }
      if (!st.user) {
        console.error(
          'Your request is being processed. Wait till it is approved.',
        );
        await navigate({
          to: '/',
        });
      }
      await navigate({
        to: '/user',
      });
    } catch (validationErr: any) {
      // here the error is no longer instance of ZodError due to serialization!!
      console.log('My errors are:', validationErr);
    }
  };

  const changeRole = (event: React.ChangeEvent<HTMLSelectElement>) => {
    event.preventDefault();
    const r = event.target.value;
    console.log('new role:', r);
    setStore_role(r);
  };
  return (
    <div>
      <form
        className="w-[90vw] md:w-[400px] my-5 p-5 border"
        onSubmit={handleSubmit}
        method="post"
      >
        <div className="w-[90vw] my-2 md:w-[300px] flex">
          <label htmlFor="email" className="w-1/3">
            E-mail
          </label>
          <input
            className="w-2/3 border p-1 rounded-md bg-gray-950"
            type="email"
            id="email"
            name="email"
            placeholder="E-mail"
            required
          />
        </div>
        {valErrors.email && <p>{valErrors.email}</p>}
        <div className="w-[90vw] my-2 md:w-[300px] flex">
          <label htmlFor="username" className="w-1/3">
            Username
          </label>
          <input
            className="w-2/3 border p-1 rounded-md bg-gray-950"
            type="text"
            id="username"
            name="username"
            placeholder="User name"
            required
          />
        </div>
        {valErrors.username && <p>{valErrors.username}</p>}
        <div className="w-[90vw] my-2 md:w-[300px] flex">
          <label htmlFor="name" className="w-1/3">
            Name
          </label>
          <input
            className="w-2/3 border p-1 rounded-md bg-gray-950"
            type="text"
            id="name"
            name="name"
            placeholder="Your name"
            required
          />
        </div>
        {valErrors.name && <p>{valErrors.name}</p>}
        <div className="w-[90vw] my-2 md:w-[300px] flex">
          <label htmlFor="password" className="w-1/3">
            Password
          </label>
          <input
            className="w-2/3 border p-1 rounded-md bg-gray-950"
            type="password"
            id="password"
            name="password"
            placeholder="Password"
            required
          />
        </div>
        {valErrors.password && <p>{valErrors.password}</p>}
        <div className="w-[90vw] my-2 md:w-[300px] flex">
          <label htmlFor="role" className="w-1/3">
            Role
          </label>
          <select
            value={store_role}
            onChange={changeRole}
            className="w-2/3 border p-1 rounded-md bg-gray-950"
            id="role"
            name="role"
            required
          >
            {retail_roles.map((role, index) => (
              <option value={role} key={index}>
                {role}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="relative w-50 h-10 bg-[#1877F2] text-white rounded-full flex justify-center items-center cursor-pointer"
        >
          <span className="text-lg">Register me</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
            viewBox="-20 -20 40 40"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            className="absolute lucide lucide-plus preview-icon inline right-2"
          >
            <circle cx="0" cy="0" r="12" stroke="#eeeeee" strokeWidth={2} />
            <path d="M0 -8 v16" />
            <path d="M-8 0 h16" />
          </svg>
        </button>
      </form>
    </div>
  );
}
