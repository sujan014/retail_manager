import { loginSchema, UserSchema } from '#/lib/schemas';
import type { CreateUserInput } from '#/lib/types/user.type';
import { loginFn, registerUserFn } from '#/server/auth/auth.function';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useState } from 'react';

export const Route = createFileRoute('/login/')({
  component: RouteLoginComponent,
});

function RouteLoginComponent() {
  const [login_register, setLogin_register] = useState(true); // true = login, false = register

  const navigate = Route.useNavigate();

  const handleRegistation = () => {
    setLogin_register(false);
  };

  const handleLogin = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const loginData = {
      email: formData.get('email') as string,
      password: formData.get('password') as string,
    };
    // ************ Debug end ************
    console.table(loginData);

    const zodValidate = loginSchema.safeParse(loginData);
    if (!zodValidate.success) {
      console.log('Enter correct credentials.');
      return;
    }
    // console.log(zodValidate);
    // return; // ************ Debug end ************
    const login = await loginFn({ data: loginData });
    if (!login.success) {
      console.error(login.message);
    }
    await navigate({
      to: '/shop',
    });
  };
  if (!login_register) {
    return <RegisterUser setLogin={() => setLogin_register(true)} />;
  }
  return (
    <div>
      <form
        className="w-[90vw] md:w-[400px] my-5 p-5 border"
        onSubmit={handleLogin}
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
        <button
          type="submit"
          className="relative w-50 h-10 bg-[#1877F2] text-white rounded-full flex justify-center items-center gap-x-6 cursor-pointer"
        >
          <span className="text-lg">Login</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            className="lucide lucide-log-in preview-icon"
          >
            <path d="m10 17 5-5-5-5" />
            <path d="M15 12H3" />
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
          </svg>
        </button>
      </form>

      <button
        onClick={handleRegistation}
        className="relative w-50 h-10 border border-[#1877F2] bg-white hover:bg-[#CCCCCC] text-[#1877F2] hover:text-[#0825a5] rounded-full flex justify-center items-center gap-x-2 cursor-pointer"
      >
        <span className="text-lg">Register New</span>
      </button>
    </div>
  );
}

type RegisterUserProps = {
  setLogin: () => void;
};

function RegisterUser({ setLogin }: RegisterUserProps) {
  const [valErrors, setValErrors] = useState({
    email: '',
    username: '',
    role: '',
    name: '',
    password: '',
  });

  const navigate = useNavigate();

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    console.log(formData);

    const userdata: CreateUserInput = {
      email: formData.get('email') as string,
      username: formData.get('username') as string,
      role: formData.get('role') as string,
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
      const st = await registerUserFn({ data: userdata });
      console.log('register state:', st.success);
      if (!st.success) {
        console.error(st.message);
      }
      await navigate({
        to: '/shop',
      });
    } catch (validationErr: any) {
      // here the error is no longer instance of ZodError due to serialization!!
      console.log('My errors are:', validationErr);
    }
  };

  const accountExists = () => {
    setLogin();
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
        <input type="hidden" id="role" name="role" value="user" required />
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
      <button
        onClick={accountExists}
        className="relative w-50 h-10 border border-[#1877F2] bg-white hover:bg-[#CCCCCC] text-[#1877F2] hover:text-[#0825a5] rounded-full flex justify-center items-center gap-x-2 cursor-pointer"
      >
        <span className="text-lg">I have an account</span>
      </button>
    </div>
  );
}
