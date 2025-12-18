'use client';

import { useTheme } from 'next-themes';
import { FC, useEffect, useState } from 'react';
import { CiSun } from 'react-icons/ci';
import { MdOutlineDarkMode } from 'react-icons/md';

const ThemeComp: FC = () => {
  const [mounted, setMounted] = useState<boolean>(false);
  const { systemTheme, theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const themeMode = theme === 'system' ? systemTheme : theme;

  return (
    <div className="">
      {mounted && themeMode === 'dark' ? (
        <CiSun
          className="cursor-pointer lg:size-8 md:size-7 sm:size-5 hover:animate-spin transition-all duration-1000 text-yellow-500"
          onClick={() => setTheme('light')}
        />
      ) : (
        <MdOutlineDarkMode
          className="cursor-pointer lg:size-8 md:size-7 max-md:size-8"
          onClick={() => setTheme('dark')}
        />
      )}
    </div>
  );
};

export default ThemeComp;
