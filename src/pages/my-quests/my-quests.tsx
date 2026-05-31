import { QuestCardView } from '../../components/quest-card-view/quest-card-view';
import { adaptQuestReservationToCard } from '../../shared/data-adapters';
import { useEffect } from 'react';
import { StatusCodes } from 'http-status-codes';
import {
  cancelReservationAction,
  fetchReservationListAction,
} from '../../store/async-actions';
import { useAppDispatch, useAppSelector } from '../../shared/hooks/redux';
import {
  selectReservationListData,
  selectReservationListError,
  selectReservationListIsNotFound,
} from '../../store/reducers/reservation-list-slice';
import { formatFetchErrorMessage } from '../../shared/utils';

const MyQuestsPage = () => {
  const dispatch = useAppDispatch();
  const reservationList = useAppSelector(selectReservationListData);
  const fetchError = useAppSelector(selectReservationListError);
  const isNotFound = useAppSelector(selectReservationListIsNotFound);

  useEffect(() => {
    dispatch(fetchReservationListAction());
  }, [dispatch]);

  const handleCancel = async (reservationId: string) => {
    const result = await dispatch(cancelReservationAction(reservationId));

    if (
      cancelReservationAction.fulfilled.match(result) ||
      (cancelReservationAction.rejected.match(result) &&
        result.payload?.status === StatusCodes.NOT_FOUND)
    ) {
      dispatch(fetchReservationListAction());
    }
  };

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
      <div className="container">
        <div className="page-content__title-wrapper">
          <h1 className="title title--size-m page-content__title">
            Мои бронирования
          </h1>
        </div>
        {fetchError && !isNotFound && (
          <p>{formatFetchErrorMessage(fetchError)}</p>
        )}
        <div className="cards-grid">
          {reservationList.map((quest) => (
            <QuestCardView
              key={quest.id}
              data={adaptQuestReservationToCard(quest)}
              onCancel={() => void handleCancel(quest.id)}
            />
          ))}
        </div>
      </div>
    </main>
  );
};

export { MyQuestsPage };
