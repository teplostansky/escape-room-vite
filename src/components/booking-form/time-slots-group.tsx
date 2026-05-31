import { UseFormRegisterReturn } from 'react-hook-form';
import type { BookingDate, TimeSlot } from '../../shared/types';

type TimeSlotsGroupProps = {
  title: string;
  date: BookingDate;
  slots: TimeSlot[];
  register: UseFormRegisterReturn;
};

const TimeSlotsGroup = ({ title, date, slots, register }: TimeSlotsGroupProps) => (
  <fieldset className="booking-form__date-section">
    <legend className="booking-form__date-title">{title}</legend>
    <div className="booking-form__date-inner-wrapper">
      {slots.map(({ time, isAvailable }) => {
        const value = `${date}-${time}`;

        return (
          <label className="custom-radio booking-form__date" key={value}>
            <input
              type="radio"
              id={value}
              value={value}
              disabled={!isAvailable}
              {...register}
            />
            <span className="custom-radio__label">{time}</span>
          </label>
        );
      })}
    </div>
  </fieldset>
);

export { TimeSlotsGroup };
