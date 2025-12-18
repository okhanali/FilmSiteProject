'use client';

import { registerInputs, registerSchema } from '@/constants';
import { auth } from '@/lib/firebase';
import { yupResolver } from '@hookform/resolvers/yup';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { FC, useState } from 'react';
import { useForm } from 'react-hook-form';

const SignInForm: FC = () => {
  const router = useRouter();
  const [firebaseError, setFirebaseError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(registerSchema),
  });

  const onSubmit = async (data: any) => {
    setFirebaseError('');
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);

      if (auth.currentUser) {
        await updateProfile(auth.currentUser, {
          displayName: data.fullName,
        });
      }
      alert('Kayıt başarılı! Yönlendiriliyorsunuz...');
      router.push('/'); // Başarılıysa anasayfaya at
    } catch (error: any) {
      if (error.code === 'auth/email-already-in-use') {
        setFirebaseError('Bu e-posta zaten kullanımda');
      } else {
        setFirebaseError(error.message);
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col w-full max-w-md p-8 gap-5 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-black/50 shadow-2xl backdrop-blur-sm"
    >
      <div className="flex flex-col gap-4">
        {registerInputs.map((input) => (
          <div key={input.id} className="flex flex-col gap-1">
            <label className="text-sm font-medium ml-1 text-gray-600 dark:text-gray-300">
              {input.label}
            </label>

            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-red-500 transition-colors">
                <input.icon size={20} />
              </div>

              <input
                type={input.type}
                placeholder={input.placeholder}
                {...register(input.name as any)}
                className={`w-full pl-10 pr-4 py-3 rounded-lg border outline-none transition-all bg-gray-50 dark:bg-black/40 
                  ${
                    errors[input.name as keyof typeof errors]
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-300 dark:border-gray-700 focus:border-red-500 focus:ring-1 focus:ring-red-500 dark:text-white'
                  }`}
              />
            </div>
            {errors[input.name as keyof typeof errors] && (
              <span className="text-xs text-red-500 font-semibold ml-1">
                {errors[input.name as keyof typeof errors]?.message as string}
              </span>
            )}
          </div>
        ))}
      </div>

      {firebaseError && (
        <div className="p-3 rounded bg-red-100 border border-red-400 text-red-700 text-sm text-center">
          {firebaseError}
        </div>
      )}

      <div className="flex flex-col gap-3 mt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-all active:scale-95 disabled:opacity-50"
        >
          {isSubmitting ? 'İşleniyor...' : 'Kayıt Ol'}
        </button>

        <button
          type="button"
          className="text-sm text-gray-500 hover:text-red-500 transition-colors"
        >
          Zaten hesabın var mı? Giriş Yap
        </button>
      </div>
    </form>
  );
};

export default SignInForm;
