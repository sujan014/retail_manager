import { useState } from 'react';

export default function SearchBar() {
  const [look, setLook] = useState('');

  const handleLook = (event: React.ChangeEvent<HTMLInputElement>) => {
    event.preventDefault();
    setLook(event.target.value);
  };

  return (
    <div className="w-[95%] h-[40px] my-5 mx-auto px-4 bg-white rounded-full flex items-center justify-evenly gap-x-4 text-black">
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
        className="lucide lucide-search preview-icon"
      >
        <path d="m21 21-4.34-4.34" />
        <circle cx="11" cy="11" r="8" />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5"
        height="24"
        viewBox="0 0 5 24"
        fill="none"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        className="lucide lucide-search preview-icon"
      >
        <path d="M3 0 3 24" stroke="gray" />
      </svg>

      <input
        type="text"
        id="text"
        className="w-full px-2 focus:outline-0"
        value={look}
        onChange={handleLook}
        placeholder="look for products, brands, categories"
      />

      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5"
        height="24"
        viewBox="0 0 5 24"
        fill="none"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        className="lucide lucide-search preview-icon"
      >
        <path d="M3 0 3 24" stroke="gray" />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="25"
        height="25"
        viewBox="-12 -12 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        className="lucide lucide-x preview-icon hover:cursor-pointer"
        onClick={() => setLook('')}
      >
        <circle cx="0" cy="0" r="11" />
        <path d="M-6 -6 6 6" />
        <path d="M-6 6 6 -6" />
      </svg>
    </div>
  );
}
