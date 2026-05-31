import { useEffect, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../shared/hooks/redux';
import {
  fetchBookingAction,
  fetchQuestAction,
  sendBookingAction,
} from '../../store/async-actions';
import {
  selectBookingData,
  selectBookingError,
  selectBookingQuestIsNotFound,
  selectBookingStatus,
  selectBookingSubmitError,
} from '../../store/reducers/booking-slice';
import { selectQuestData } from '../../store/reducers/quest-slice';
import { AppRoutes, AsyncStatus } from '../../shared/constants';
import { BookingMap } from '../../components/booking-map/booking-map';
import {
  BookingForm,
  BookingFormData,
} from '../../components/booking-form/booking-form';
import { Spinner } from '../../components/spinner/spinner';

const BookingPage = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const bookingData = useAppSelector(selectBookingData);
  const quest = useAppSelector(selectQuestData);
  const asyncStatus = useAppSelector(selectBookingStatus);
  const fetchError = useAppSelector(selectBookingError);
  const submitError = useAppSelector(selectBookingSubmitError);
  const isBookingQuestNotFound = useAppSelector(selectBookingQuestIsNotFound);

  const [selectedPlaceId, setSelectedPlaceId] = useState('');
  const selectedPlace =
    bookingData.find((place) => place.id === selectedPlaceId) ?? bookingData[0];

  useEffect(() => {
    if (!id) {
      return;
    }

    dispatch(fetchBookingAction(id));
    dispatch(fetchQuestAction(id));
  }, [dispatch, id]);

  if (!id) {
    return <Navigate to={AppRoutes.NotFound} replace />;
  }

  const handleSubmit = async (formData: BookingFormData) => {
    if (!selectedPlace) {
      return;
    }

    const result = await dispatch(
      sendBookingAction({
        id,
        data: { ...formData, placeId: selectedPlace.id },
      }),
    );

    if (sendBookingAction.fulfilled.match(result)) {
      navigate(AppRoutes.MyQuests);
    }
  };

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
            {quest?.title}
          </p>
        </div>
        {bookingData.length > 0 && (
          <>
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
            <BookingForm
              fetchError={submitError}
              slots={selectedPlace.slots}
              peopleMinMax={quest?.peopleMinMax}
              onSubmit={(formData) => void handleSubmit(formData)}
            />
          </>
        )}
      </div>
    </main>
  );
};

export { BookingPage };
