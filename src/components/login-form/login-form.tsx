import { LoginValidation } from '../../shared/constants';
import { type HttpError } from '../../shared/http-error';
import type { LoginRequest } from '../../shared/types';
import { useForm } from 'react-hook-form';
import { Spinner } from '../spinner/spinner';
import cn from 'classnames';
import styles from './login-form.module.css';
import { StatusCodes } from 'http-status-codes';

type LoginFormProps = {
  isLoading: boolean;
  authError: HttpError | null;
  onSubmit: (formData: LoginRequest) => void;
};

const formatAuthErrorMessage = (error: HttpError): string => {
  const statusPrefix = error.status ? `Error ${error.status}: ` : '';
  return `${statusPrefix}${error.message}`;
};

const LoginForm = ({ isLoading, authError, onSubmit }: LoginFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm<LoginRequest>({
    mode: 'onChange',
  });

  const isSubmitDisabled = isSubmitting || isLoading || !isValid;

  return (
    <div className="login__form">
      <form
        className="login-form"
        onSubmit={(e) => void handleSubmit(onSubmit)(e)}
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
                placeholder="Адрес электронной почты"
                aria-invalid={Boolean(errors.email)}
                {...register('email', {
                  required: LoginValidation.Email.RequiredMessage,
                  pattern: {
                    value: LoginValidation.Email.Pattern,
                    message: LoginValidation.Email.ErrorMessage,
                  },
                })}
              />
              {errors.email && (
                <span className={styles.errorMessage}>
                  {errors.email.message}
                </span>
              )}
            </div>

            <div className="custom-input login-form__input">
              <label className="custom-input__label" htmlFor="password">
                Пароль
              </label>
              <input
                type="password"
                id="password"
                placeholder="Пароль"
                aria-invalid={Boolean(errors.password)}
                {...register('password', {
                  required: LoginValidation.Password.RequiredMessage,
                  pattern: {
                    value: LoginValidation.Password.Pattern,
                    message: LoginValidation.Password.ErrorMessage,
                  },
                })}
              />
              {errors.password && (
                <span className={styles.errorMessage}>
                  {errors.password.message}
                </span>
              )}
            </div>
          </div>

          <button
            className="btn btn--accent btn--general login-form__submit"
            type="submit"
            disabled={isSubmitDisabled}
          >
            {isSubmitDisabled ? <Spinner compact /> : 'Войти'}
          </button>

          {authError && authError.status !== StatusCodes.UNAUTHORIZED && (
            <span className={cn(styles.errorMessage, styles.authError)}>
              {formatAuthErrorMessage(authError)}
            </span>
          )}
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
