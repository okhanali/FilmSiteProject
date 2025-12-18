import Link from 'next/link';
import { FC } from 'react';

const Tabs: FC = () => {
  return (
    <div>
      <div className="flex gap-5 items-center justify-center">
        <Link href="/?genre=popular" className="tabsLink">
          En Popüler
        </Link>
        <Link href="/?genre=upcoming" className="tabsLink">
          Yakında Gelecek
        </Link>
      </div>
    </div>
  );
};

export default Tabs;
