import { FC } from 'react';

const Footer: FC = () => {
  return (
    <footer className="w-full dark:bg-black bg-white border-t dark:border-white/5 border-black/20 py-6 mt-auto  shadow-sm shadow-black flex items-center justify-center">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm dark:text-gray-400 text-gray-600 font-prg">
          <span className="dark:text-white text-black font-title">HD Film İzle</span> &copy;{' '}
          {new Date().getFullYear()} Tüm hakları saklıdır.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
