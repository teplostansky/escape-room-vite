import { useEffect, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../shared/hooks/redux';
import { fetchBookingAction } from '../../store/async-actions';
import {
  selectBookingData,
  selectBookingError,
  selectBookingQuestIsNotFound,
  selectBookingStatus,
} from '../../store/reducers/booking-slice';
import { AppRoutes, AsyncStatus } from '../../shared/constants';
import { BookingMap } from '../../components/booking-map/booking-map';
import { BookingForm } from '../../components/booking-form/booking-form';
import { Spinner } from '../../components/spinner/spinner';

const BookingPage = () => {
  const params = useParams();
  const dispatch = useAppDispatch();
  const bookingData = useAppSelector(selectBookingData);
  const asyncStatus = useAppSelector(selectBookingStatus);
  const fetchError = useAppSelector(selectBookingError);
  const isBookingQuestNotFound = useAppSelector(selectBookingQuestIsNotFound);

  const [selectedPlaceId, setSelectedPlaceId] = useState('');
  const selectedPlace =
    bookingData.find((place) => place.id === selectedPlaceId) ?? bookingData[0];

  useEffect(() => {
    if (!params.id) {
      return;
    }

    dispatch(fetchBookingAction(params.id));
  }, [dispatch, params.id]);

  if (!params.id) {
    return <Navigate to={AppRoutes.NotFound} replace />;
  }

  if (asyncStatus !== AsyncStatus.Loading && isBookingQuestNotFound) {
    return (
      <Navigate
        to={AppRoutes.NotFound}
        replace
        state={{ message: fetchError?.message }}
      />
    );
  }

  if (asyncStatus === AsyncStatus.Loading) {
    return (
      <main className="page-content decorated-page">
        <Spinner />
      </main>
    );
  }

  if (asyncStatus === AsyncStatus.Failed && fetchError) {
    return (
      <main className="page-content decorated-page">
        <p>{fetchError.message}</p>
      </main>
    );
  }

  return (
    <main className="page-content decorated-page">
      <div className="decorated-page__decor" aria-hidden="true">
        <picture>
          <source
            type="image/webp"
            srcSet="/img/content/maniac/maniac-bg-size-m.webp, /img/content/maniac/maniac-bg-size-m@2x.webp 2x"
          />
          <img
            src="/img/content/maniac/maniac-bg-size-m.jpg"
            srcSet="/img/content/maniac/maniac-bg-size-m@2x.jpg 2x"
            width={1366}
            height={1959}
            alt=""
          />
        </picture>
      </div>
      <div className="container container--size-s">
        <div className="page-content__title-wrapper">
          <h1 className="subtitle subtitle--size-l page-content__subtitle">
            Бронирование квеста
          </h1>
          <p className="title title--size-m title--uppercase page-content__title">
            Маньяк
          </p>
        </div>
        {bookingData.length > 0 && (
          <div className="page-content__item">
            <div className="booking-map">
              <BookingMap
                places={bookingData}
                selectedPlaceId={selectedPlace?.id ?? ''}
                onSelectPlace={setSelectedPlaceId}
              />
              <p className="booking-map__address">
                Вы&nbsp;выбрали: {selectedPlace?.location.address}
              </p>
            </div>
          </div>
        )}
        <BookingForm />
      </div>
    </main>
  );
};

export { BookingPage };
