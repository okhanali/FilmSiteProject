import SignInForm from '@/components/form/SignInForm';
import { FC } from 'react';

const SignInPage: FC = () => {
  return (
    <div className="flex items-center justify-center shadow shadow-white py-10 my-30 mr-20">
      <div className="flex flex-col">
        <h1 className="font-title text-2xl mb-4 text-center">HD Film Kayıt Ol</h1>
        <div>
          <SignInForm />
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
