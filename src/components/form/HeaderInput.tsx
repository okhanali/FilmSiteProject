'use client';

import { useRouter } from 'next/navigation';
import { FC, FormEvent, useState } from 'react';
import { BiSearch } from 'react-icons/bi';

const HeaderInput: FC = () => {
  const [keyword, setKeyword] = useState('');
  const router = useRouter();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!keyword.trim()) return;

    router.push(`/search?keyword=${keyword}`);
  };
  return (
    <form onSubmit={handleSubmit} className="flex items-center justify-center relative">
      <input
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        type="text"
        placeholder="Arama Yapınız..."
        className="border lg:p-4 md:p-3 sm:p-2 rounded-xl lg:w-96 md:w-78 outline-none"
      />
      <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer">
        <BiSearch className="lg:size-7 md:size-6 font-semibold text-gray-500" />
      </button>
    </form>
  );
};

export default HeaderInput;
