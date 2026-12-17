import { logoutFn } from '#/server/auth/auth.function';
import { Bell } from 'lucide-react';

export function AuthNavBar() {
  const handleLogout = async () => {
    await logoutFn();
    window.location.reload();
  };

  return (
    <div className="w-100vw h-14 flex justify-between items-center px-2 border">
      <p className="text-white font-bold text-3xl">Your own retail mart.</p>
      <div className="flex gap-x-4 mr-2">
        <button className="w-[35px] h-[35px] rounded-full border border-white bg-[#444444] flex justify-center items-center hover:cursor-pointer">
          <Bell />
        </button>
        <button className="w-[35px] h-[35px] rounded-full border border-white bg-[#444444] flex justify-center items-center hover:cursor-pointer">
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
            className="lucide lucide-user preview-icon"
          >
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </button>
        <button
          className="w-[35px] h-[35px] rounded-full border border-white bg-[#444444] flex justify-center items-center hover:cursor-pointer"
          onClick={handleLogout}
        >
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
            className="lucide lucide-log-out preview-icon"
          >
            <path d="m16 17 5-5-5-5" />
            <path d="M21 12H9" />
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          </svg>
        </button>
      </div>
    </div>
  );
}
