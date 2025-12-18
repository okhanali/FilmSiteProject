import { IMovie } from '@/types/types';
import Link from 'next/link';
import { FC } from 'react';

interface Props {
  movie: IMovie;
}

const MovieButton: FC<Props> = ({ movie }) => {
  return (
    <Link href={`/detail/${movie.id}`}>
      <button className="w-full  border dark:border-black border-gray-300 bg-gray-200 shadow shadow-black dark:shadow-white dark:bg-black dark:hover:bg-white dark:hover:text-black text-lg rounded-md cursor-pointer py-1 hover:bg-black hover:text-white transition duration-300 ">
        İncele
      </button>
    </Link>
  );
};

export default MovieButton;
