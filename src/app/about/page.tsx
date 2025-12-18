import Image from 'next/image';
import { FC } from 'react';

const AboutPage: FC = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0 hidden dark:block">
        <Image
          src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop"
          alt="Cinema Dark Background"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="absolute inset-0 z-0 block dark:hidden">
        <Image
          src="https://plus.unsplash.com/premium_photo-1682125771198-f7cbed7cb868?q=80&w=1160&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Cinema Light Background"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-white/50" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-title font-bold mb-6 tracking-wide drop-shadow-xl animate-fade-in-up text-gray-800 dark:text-white ">
          SİNEMA BİZİM TUTKUMUZ
        </h1>

        <div className="max-w-3xl mx-auto space-y-6 text-lg md:text-xl leading-relaxed font-semibold font-prg text-gray-600 dark:text-gray-300">
          <p>
            Her şey tek bir film karesiyle başladı. Bizler, sadece film izleyen değil, o filmlerin
            içinde yaşayan bir ekibiz. Amacımız, vizyondaki en yeni yapımlardan unutulmaz klasiklere
            kadar geniş bir arşiv sunarak sinemaseverlere rehberlik etmek.
          </p>
          <p>
            Burada sadece puanlar veya özetler yok; filmlerin ruhunu, yönetmenlerin vizyonunu ve
            oyuncuların emeğini ön plana çıkaran dürüst bir bakış açısı var.
          </p>
        </div>

        <div className="mt-12 p-6 border-t border-b border-gray-400 dark:border-white/20 inline-block">
          <p className="italic text-2xl font-serif text-gray-800 dark:text-gray-100">
            "Sinema, hayatın sıkıcılığından kaçıp hayallere sığındığımız yerdir."
          </p>
        </div>

        {/* İstatistikler */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {/* Kutu 1 */}
          <div className="p-4 rounded-lg backdrop-blur-sm bg-white/10 dark:bg-white/10">
            <h3 className="text-3xl font-bold text-yellow-600 dark:text-yellow-500">10,000+</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Film Arşivi</p>
          </div>

          {/* Kutu 2 */}
          <div className="p-4 rounded-lg backdrop-blur-sm bg-white/10 dark:bg-white/10">
            <h3 className="text-3xl font-bold text-yellow-600 dark:text-yellow-500">Her Gün</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Güncel İçerik</p>
          </div>

          {/* Kutu 3 */}
          <div className="p-4 rounded-lg backdrop-blur-sm bg-white/10 dark:bg-white/10">
            <h3 className="text-3xl font-bold text-yellow-600 dark:text-yellow-500">%100</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Sinema Aşkı</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
