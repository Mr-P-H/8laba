import * as yup from 'yup';

// Схема для регистрации
export const registerSchema = yup.object().shape({
  name: yup
    .string()
    .min(2, 'Имя должно содержать минимум 2 символа')
    .max(50, 'Имя не должно превышать 50 символов')
    .required('Имя обязательно для заполнения'),
  email: yup
    .string()
    .email('Введите корректный email')
    .required('Email обязателен для заполнения'),
  password: yup
    .string()
    .min(6, 'Пароль должен содержать минимум 6 символов')
    .matches(
      /^(?=.*[A-Za-z])(?=.*\d)/,
      'Пароль должен содержать хотя бы одну букву и одну цифру'
    )
    .required('Пароль обязателен для заполнения'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Пароли должны совпадать')
    .required('Подтвердите пароль'),
  agreeTerms: yup
    .boolean()
    .oneOf([true], 'Вы должны принять условия использования')
});

// Схема для авторизации
export const loginSchema = yup.object().shape({
  email: yup
    .string()
    .email('Введите корректный email')
    .required('Email обязателен для заполнения'),
  password: yup
    .string()
    .required('Пароль обязателен для заполнения')
});

// Схема для обратной связи
export const feedbackSchema = yup.object().shape({
  name: yup
    .string()
    .min(2, 'Имя должно содержать минимум 2 символа')
    .max(50, 'Имя не должно превышать 50 символов')
    .required('Имя обязательно для заполнения'),
  email: yup
    .string()
    .email('Введите корректный email')
    .required('Email обязателен для заполнения'),
  rating: yup
    .number()
    .min(1, 'Минимальная оценка - 1')
    .max(5, 'Максимальная оценка - 5')
    .required('Оценка обязательна'),
  message: yup
    .string()
    .min(10, 'Сообщение должно содержать минимум 10 символов')
    .max(500, 'Сообщение не должно превышать 500 символов')
    .required('Сообщение обязательно для заполнения')
});