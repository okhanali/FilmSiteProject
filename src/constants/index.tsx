import { IForm } from '@/types/types';
import { FiCheckCircle, FiLock, FiMail, FiUser } from 'react-icons/fi';
import * as yup from 'yup';

// En az 1 büyük harf, 1 küçük harf, 1 rakam ve en az 6 karakter
const passwordRules = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

// Sadece harfler ve boşluk (Rakam giremez)
const nameRules = /^[a-zA-ZğüşıöçĞÜŞİÖÇ\s]*$/;

export const registerSchema = yup.object().shape({
  fullName: yup
    .string()
    .matches(nameRules, 'Ad soyad sadece harflerden oluşmalıdır')
    .required('Ad Soyad zorunludur')
    .min(3, 'En az 3 karakter olamlı'),

  email: yup.string().email('Geçerli bir e-posta giriniz').required('E-posta zorunludur'),

  password: yup
    .string()
    .matches(passwordRules, 'En az 1 büyük, 1 küçük harf ve sayı içermeli')
    .required('Şifre Zorunlu'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Şifreler eşleşmiyor')
    .required('Şifre tekrarı zorunludur'),
});

export const registerInputs: IForm[] = [
  {
    id: 1,
    name: 'fullName',
    type: 'text',
    placeholder: 'Örn: Ali Okhan',
    label: 'Ad Soyad',
    icon: FiUser,
  },
  {
    id: 2,
    name: 'email',
    type: 'email',
    placeholder: 'Örn: ali@example.com',
    label: 'E-Posta Adresi',
    icon: FiMail,
  },
  {
    id: 3,
    name: 'password',
    type: 'password',
    placeholder: '******',
    label: 'Şifre',
    icon: FiLock,
  },
  {
    id: 4,
    name: 'confirmPassword',
    type: 'password',
    placeholder: '******',
    label: 'Şifre Tekrarı',
    icon: FiCheckCircle,
  },
];
