import { QuestCardView } from '../../components/quest-card-view/quest-card-view';
import { adaptQuestReservationToCard } from '../../shared/data-adapters';
import { useEffect } from 'react';
import { fetchReservationListAction } from '../../store/async-actions';
import { useAppDispatch, useAppSelector } from '../../shared/hooks/redux';
import { selectReservationListData } from '../../store/reducers/reservation-list-slice';

const MyQuestsPage = () => {
  const dispatch = useAppDispatch();
  const reservationList = useAppSelector(selectReservationListData);

  useEffect(() => {
    dispatch(fetchReservationListAction());
  }, [dispatch]);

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
        <div className="cards-grid">
          {reservationList.map((quest) => (
            <QuestCardView
              key={quest.id}
              data={adaptQuestReservationToCard(quest)}
              onCancel={() => console.log()}
            />
          ))}
        </div>
      </div>
    </main>
  );
};

export { MyQuestsPage };
