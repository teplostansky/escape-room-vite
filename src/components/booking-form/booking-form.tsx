import cn from 'classnames';
import { useForm } from 'react-hook-form';
import { type HttpError } from '../../shared/http-error';
import type {
  BookingDate,
  BookingRequest,
  BookingSlots,
  PeopleMinMax,
} from '../../shared/types';
import { TimeSlotsGroup } from './time-slots-group';
import { Spinner } from '../spinner/spinner';
import { BookingValidation } from '../../shared/constants';
import styles from './booking-form.module.css';
import { formatFetchErrorMessage } from '../../shared/utils';

type BookingFormProps = {
  fetchError: HttpError | null;
  slots: BookingSlots;
  peopleMinMax?: PeopleMinMax;
  onSubmit: (formData: BookingFormData) => void;
};

export type BookingFormData = Omit<BookingRequest, 'placeId'>;

type FormData = {
  date: string;
  name: string;
  tel: string;
  person: number;
  children: boolean;
  agreement: boolean;
};

const BookingForm = ({
  fetchError,
  slots,
  peopleMinMax,
  onSubmit,
}: BookingFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    mode: 'all',
  });

  const [minPeople, maxPeople] = peopleMinMax ?? [];

  const handleFormSubmit = (data: FormData) => {
    const { date: dateTime, name, tel, person, children } = data;
    const [date, time] = dateTime.split('-');
    onSubmit({
      date: date as BookingDate,
      time,
      contactPerson: name,
      phone: tel,
      withChildren: children,
      peopleCount: person,
    });
  };

  const dateRegistration = register('date', {
    required: BookingValidation.Date.RequiredMessage,
  });

  return (
    <form
      className="booking-form"
      onSubmit={(e) => void handleSubmit(handleFormSubmit)(e)}
    >
      <fieldset className={cn('booking-form__section', styles.errorContainer)}>
        <legend className="visually-hidden">Выбор даты и времени</legend>
        <TimeSlotsGroup
          title="Сегодня"
          date="today"
          slots={slots.today}
          register={dateRegistration}
        />
        <TimeSlotsGroup
          title="Завтра"
          date="tomorrow"
          slots={slots.tomorrow}
          register={dateRegistration}
        />
        {errors.date && (
          <span className={cn(styles.errorMessage, styles.errorOffset)}>
            {errors.date.message}
          </span>
        )}
      </fieldset>
      <fieldset className="booking-form__section">
        <legend className="visually-hidden">Контактная информация</legend>
        <div className="custom-input booking-form__input">
          <label className="custom-input__label" htmlFor="name">
            Ваше имя
          </label>
          <input
            type="text"
            id="name"
            placeholder="Имя"
            {...register('name', {
              required: BookingValidation.Name.RequiredMessage,
              pattern: {
                value: BookingValidation.Name.Pattern,
                message: BookingValidation.Name.ErrorMessage,
              },
            })}
          />
          {errors.name && (
            <span className={styles.errorMessage}>{errors.name.message}</span>
          )}
        </div>
        <div className="custom-input booking-form__input">
          <label className="custom-input__label" htmlFor="tel">
            Контактный телефон
          </label>
          <input
            type="tel"
            id="tel"
            placeholder="Телефон"
            {...register('tel', {
              required: BookingValidation.Tel.RequiredMessage,
              pattern: {
                value: BookingValidation.Tel.Pattern,
                message: BookingValidation.Tel.ErrorMessage,
              },
            })}
          />
          {errors.tel && (
            <span className={styles.errorMessage}>{errors.tel.message}</span>
          )}
        </div>
        <div className="custom-input booking-form__input">
          <label className="custom-input__label" htmlFor="person">
            Количество участников
          </label>
          <input
            type="number"
            id="person"
            min={minPeople}
            max={maxPeople}
            placeholder="Количество участников"
            {...register('person', {
              required: BookingValidation.PersonCount.RequiredMessage,
              valueAsNumber: true,
              ...(minPeople !== undefined && {
                min: {
                  value: minPeople,
                  message: BookingValidation.PersonCount.GetMinMessage(minPeople),
                },
              }),
              ...(maxPeople !== undefined && {
                max: {
                  value: maxPeople,
                  message: BookingValidation.PersonCount.GetMaxMessage(maxPeople),
                },
              }),
            })}
          />
          {errors.person && (
            <span className={styles.errorMessage}>{errors.person.message}</span>
          )}
        </div>
        <label className="custom-checkbox booking-form__checkbox booking-form__checkbox--children">
          <input type="checkbox" id="children" {...register('children')} />
          <span className="custom-checkbox__icon">
            <svg width="20" height="17" aria-hidden="true">
              <use xlinkHref="#icon-tick" />
            </svg>
          </span>
          <span className="custom-checkbox__label">
            Со&nbsp;мной будут дети
          </span>
        </label>
      </fieldset>
      <button
        className="btn btn--accent btn--cta booking-form__submit"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? <Spinner compact /> : 'Забронировать'}
      </button>
      {fetchError && (
        <span className={cn(styles.errorMessage, styles.fetchError)}>
          {formatFetchErrorMessage(fetchError)}
        </span>
      )}
      <div className={styles.errorContainer}>
        <label
          className={cn(
            'custom-checkbox',
            'booking-form__checkbox',
            'booking-form__checkbox--agreement',
          )}
        >
          <input
            type="checkbox"
            aria-invalid={Boolean(errors.agreement)}
            {...register('agreement', {
              required: BookingValidation.Agreement.RequiredMessage,
            })}
          />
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
        {errors.agreement && (
          <span className={cn(styles.errorMessage, styles.errorOffset)}>
            {errors.agreement.message}
          </span>
        )}
      </div>
    </form>
  );
};

export { BookingForm };
