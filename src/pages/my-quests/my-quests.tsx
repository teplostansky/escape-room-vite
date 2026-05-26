import { Layout } from '../../components/layout/layout';
import { reservationsMock } from '../../mocks/quests';
import { QuestCardView } from '../../components/quest-card-view/quest-card-view';
import { adaptQuestReservationToCard } from '../../shared/data-adapters';

const MyQuestsPage = () => (
  <Layout isAuthorized>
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
          {reservationsMock.map((quest) => (
            <QuestCardView
              key={quest.id}
              data={adaptQuestReservationToCard(quest)}
              onCancel={() => console.log()}
            />
          ))}
        </div>
      </div>
    </main>
  </Layout>
);

export { MyQuestsPage };
