import Movies from '@/components/movies/Movies';
import Tabs from '@/components/tabs/Tabs';
import { getMovie } from '@/services';
import { FC } from 'react';

interface Props {
  searchParams: Promise<{
    genre?: string;
  }>;
}

const Home: FC<Props> = async ({ searchParams }) => {
  const { genre } = await searchParams;

  const movies = await getMovie(genre);

  return (
    <div className="container flex flex-col gap-10 mx-auto">
      <Tabs />

      <div className="grid lg:grid-cols-4  md:grid-cols-3 sm:grid-cols-2 place-items-center gap-5 ">
        {movies.map((movie) => (
          <Movies key={movie.id} movies={movie} />
        ))}
      </div>
    </div>
  );
};

export default Home;
