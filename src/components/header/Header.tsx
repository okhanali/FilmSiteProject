import Link from 'next/link';
import { FC } from 'react';
import { BiFilm } from 'react-icons/bi';
import HeaderInput from '../form/HeaderInput';
import ThemeComp from '../theme/ThemeComp';

const Header: FC = () => {
  return (
    <div className="py-5 flex items-center gap-5 justify-between shadow shadow-black dark:shadow-white dark:bg-black/50 bg-white px-10 ">
      <Link href="/" className="flex items-center gap-1">
        <h1 className="font-title font-bold lg:text-4xl md:text-2xl sm:text-xl ">HD Film</h1>
        <BiFilm className="lg:size-12 md:size-7 sm:size-6" />
      </Link>
      <div className="flex items-center gap-10 max-md:gap-5">
        <HeaderInput />
        <ThemeComp />
        <nav className="flex items-center justify-center gap-5 ">
          <Link href="/about" className="font-title font-semibold lg:text-2xl md:text-lg ">
            About
          </Link>
          <Link href="/login" className="font-title font-semibold lg:text-2xl md:text-lg">
            Sign In
          </Link>
        </nav>
      </div>
    </div>
  );
};

export default Header;
