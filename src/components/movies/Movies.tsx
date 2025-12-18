import { IMovie } from '@/types/types';
import Image from 'next/image';
import { FC } from 'react';
import MovieButton from './MovieButton';

interface Props {
  movies: IMovie;
}

const Movies: FC<Props> = ({ movies }) => {
  const BASE_IMG_URL = 'https://image.tmdb.org/t/p/w500';
  return (
    <div className="flex flex-col gap-1 h-full justify-between">
      <div className="group relative cursor-alias overflow-hidden rounded-xl">
        <Image
          src={`${BASE_IMG_URL}${movies.poster_path}`}
          alt={movies.title}
          width={350}
          height={500}
          className="object-cover transition-transform duration-300 group-hover:scale-105 w-full"
        />
        <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/60" />
        <div className="absolute top-5 left-3  text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <h1 className="md:text-lg sm:text-md font-title  font-bold drop-shadow-md">
            {movies.title}
          </h1>
        </div>
      </div>
      {/* Button */}
      <div className="mt-auto pt-2">
        <MovieButton movie={movies} />
      </div>
    </div>
  );
};

export default Movies;
