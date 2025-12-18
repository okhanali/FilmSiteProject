import Movies from '@/components/movies/Movies';
import { searchMovie } from '@/services';
import { IMovie } from '@/types/types';
import { FC } from 'react';

interface Props {
  searchParams: Promise<{
    keyword: string;
  }>;
}

const SearchPage: FC<Props> = async ({ searchParams }) => {
  const { keyword } = await searchParams;

  if (!keyword) {
    return <div>Aranacak kelime bulunamadı</div>;
  }

  const movies = (await searchMovie(keyword)) as IMovie[];

  if (!movies || !Array.isArray(movies) || movies.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-75 p-10">
        <h2 className="text-2xl font-bold text-red-500">Sonuç Bulunamadı!</h2>
        <p className="text-gray-500 mt-2">
          "{keyword}" aramasıyla ilgili veri alınamadı veya sonuç yok.
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-5">
      {movies ? (
        <h1 className="lg:text-3xl md:text-2xl sm:text-xl  font-title mb-10 tracking-wide">
          "{keyword}" ile ilgili
        </h1>
      ) : (
        ''
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {movies.map((movieItem) => (
          <Movies key={movieItem.id} movies={movieItem} />
        ))}
      </div>
    </div>
  );
};

export default SearchPage;
