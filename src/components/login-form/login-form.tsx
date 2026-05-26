import { type ChangeEvent, type FormEvent, useState } from 'react';
import { LOGIN_PASSWORD_PATTERN } from '../../shared/constants';
import type { LoginRequest } from '../../shared/types';

type FormData = {
  email: string;
  password: string;
};

type LoginFormProps = { onSubmit: (formData: LoginRequest) => void };

const LoginForm = ({ onSubmit }: LoginFormProps) => {
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
  });

  const isFormIncomplete = !formData.email || !formData.password;
  const isSubmitDisabled = isFormIncomplete;

  const resetForm = () => {
    setFormData({
      email: '',
      password: '',
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    onSubmit(formData);
    resetForm();
  };

  const handleFieldChange =
    (field: keyof FormData) => (event: ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value;
      setFormData((prev) => ({ ...prev, [field]: value }));
    };

  return (
    <div className="login__form">
      <form
        className="login-form"
        action="#"
        method="post"
        onSubmit={handleSubmit}
      >
        <div className="login-form__inner-wrapper">
          <h1 className="title title--size-s login-form__title">Вход</h1>
          <div className="login-form__inputs">
            <div className="custom-input login-form__input">
              <label className="custom-input__label" htmlFor="email">
                E&nbsp;&ndash;&nbsp;mail
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Адрес электронной почты"
                required
                value={formData.email}
                onChange={handleFieldChange('email')}
              />
            </div>
            <div className="custom-input login-form__input">
              <label className="custom-input__label" htmlFor="password">
                Пароль
              </label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Пароль"
                required
                pattern={LOGIN_PASSWORD_PATTERN}
                value={formData.password}
                onChange={handleFieldChange('password')}
              />
            </div>
          </div>
          <button
            className="btn btn--accent btn--general login-form__submit"
            type="submit"
            disabled={isSubmitDisabled}
          >
            Войти
          </button>
        </div>
        <label className="custom-checkbox login-form__checkbox">
          <input type="checkbox" name="user-agreement" required />
          <span className="custom-checkbox__icon">
            <svg width="20" height="17" aria-hidden="true">
              <use xlinkHref="#icon-tick" />
            </svg>
          </span>
          <span className="custom-checkbox__label">
            Я&nbsp;согласен с{' '}
            <a className="link link--active-silver link--underlined" href="#">
              правилами обработки персональных данных
            </a>
            &nbsp;и пользовательским соглашением
          </span>
        </label>
      </form>
    </div>
  );
};

export { LoginForm };
