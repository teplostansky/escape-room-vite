import { Link } from 'react-router-dom';
import { AppRoutes } from '../../shared/constants';
import { QuestPreview, QuestReservation } from '../../mocks/types';

type QuestCardData = QuestPreview | QuestReservation;

// TODO: Слишком много логики в карточке, стоит подумать над тем чтобы вынести логику в конфиг а в карточку передавать универсальные данные чтото на подобии DTO
function isQuestReservation(quest: QuestCardData): quest is QuestReservation {
  return 'location' in quest;
}

type QuestCardProps = {
  quest: QuestCardData;
  variant: 'quests' | 'reservation';
};

const QuestCard = ({ quest, variant }: QuestCardProps) => {
  const isReservation = variant === 'reservation';
  const isReservationData = isQuestReservation(quest);
  const questData = isReservationData ? quest.quest : quest;

  const people = isReservationData
    ? `${quest.peopleCount}`
    : `${quest.peopleMinMax[0]} - ${quest.peopleMinMax[0]} чел`;

  const webpSrcSet = isReservation
    ? `${questData.previewImgWebp}, ${questData.previewImgWebp.replace('-s.', '-l.')} 2x`
    : questData.previewImgWebp;

  const jpgSrcSet = isReservation
    ? `${questData.previewImg}, ${questData.previewImg.replace('-s.', '-l.')} 2x`
    : questData.previewImg;

  const altText = isReservationData
    ? `${questData.title}. ${quest.location.address}`
    : questData.title;

  return (
    <article className="quest-card">
      <div className="quest-card__img">
        <picture>
          <source type="image/webp" srcSet={webpSrcSet} />
          <img
            src={questData.previewImg}
            srcSet={jpgSrcSet}
            width={344}
            height={232}
            alt={altText}
          />
        </picture>
      </div>

      <div className="quest-card__content">
        <div className="quest-card__info-wrapper">
          <Link className="quest-card__link" to={AppRoutes.QuestById(quest.id)}>
            {questData.title}
          </Link>
        </div>

        <ul className="tags quest-card__tags">
          <li className="tags__item">
            <svg width="11" height="14" aria-hidden="true">
              <use xlinkHref="#icon-person" />
            </svg>
            {people}
          </li>
          <li className="tags__item">
            <svg width="14" height="14" aria-hidden="true">
              <use xlinkHref="#icon-level" />
            </svg>
            {questData.level}
          </li>
        </ul>

        {isReservation && (
          <button
            className="btn btn--accent btn--secondary quest-card__btn"
            type="button"
          >
            Отменить
          </button>
        )}
      </div>
    </article>
  );
};

export { QuestCard };
