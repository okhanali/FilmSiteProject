import { getMovieDetail } from '@/services';
import Image from 'next/image';
import { FC } from 'react';

interface Props {
  params: Promise<{
    id: string;
  }>;
}

const MoviePageDetail: FC<Props> = async ({ params }) => {
  const { id } = await params;

  const movieDetail = await getMovieDetail(id);

  const BASE_IMG_URL = 'https://image.tmdb.org/t/p/w500';

  return (
    <div className="grid lg:grid-cols-2 md:grid-cols-1">
      {/* Sol Taraf */}
      <div className="flex items-center justify-center">
        <Image
          src={`${BASE_IMG_URL}${movieDetail.poster_path}`}
          width={490}
          height={100}
          className="object-cover"
          alt={movieDetail.title}
        />
      </div>
      {/* Sağ Taraf */}
      <div className=" flex flex-col items-center lg:mr-30 md:mt-10">
        <h1 className="lg:text-3xl md:text-2xl sm:text-xl text-center font-title font-bold mb-5">
          {movieDetail.title}
        </h1>
        <p className="font-prg leading-relaxed md:text-sm lg:text-lg text-gray-800 dark:text-white text-shadow-md">
          {movieDetail.overview}
        </p>

        <div className="flex items-center  justify-center gap-10 mt-10">
          <div className="flex gap-2 items-center">
            <h5 className="detailTitle">Dil:</h5>
            <span className="detailPrg">{movieDetail.original_language}</span>
          </div>
          <div className="flex gap-2">
            <h5 className="detailTitle">Oy Ortalaması:</h5>
            <span className="detailPrg">{movieDetail.vote_average}</span>
          </div>
          <div className="flex gap-2">
            <h5 className="detailTitle">Oy Sayısı:</h5>
            <span className="detailPrg">{movieDetail.vote_count}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MoviePageDetail;
