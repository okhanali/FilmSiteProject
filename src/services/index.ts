import { IMovie } from '@/types/types';

const BASE_URL = 'https://api.themoviedb.org/3';
const API = process.env.NEXT_API_KEY;

const getMovie = async (genre: string = 'popular'): Promise<IMovie[]> => {
  const res = await fetch(`${BASE_URL}/movie/${genre}?api_key=${API}&language=en-US&page=1`);
  const data = await res.json();

  return data.results;
};

const getMovieDetail = async (id: string) => {
  const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API}&language=en-US`);

  return res.json();
};

const searchMovie = async (keyword: string): Promise<IMovie[]> => {
  const res = await fetch(
    `${BASE_URL}/search/movie?api_key=${API}&query=${keyword}&language=en-US&page=1`,
    {
      next: { revalidate: 0 },
    }
  );

  const data = await res.json();

  return data.results;
};

export { getMovie, getMovieDetail, searchMovie };
