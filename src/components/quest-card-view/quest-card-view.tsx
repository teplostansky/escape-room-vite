import { Link } from 'react-router-dom';
import type { BookingDate, QuestCardData, QuestLevel } from '../../shared/types';
import { BookingDates, QuestLevels } from '../../shared/constants';
import { toCapitalize } from '../../shared/utils';

type QuestCardViewProps = {
  data: QuestCardData;
  onCancel?: (id: string) => void;
};

const QuestCardView = ({ data, onCancel }: QuestCardViewProps) => {
  const getDateLabel = (value: BookingDate) =>
    BookingDates[toCapitalize(value)].Label;

  const getLevelLabel = (value: QuestLevel) => QuestLevels[toCapitalize(value)].Label;

  return (
    <article className="quest-card">
      <div className="quest-card__img">
        <picture>
          <source type="image/webp" srcSet={data.image.webpSrcSet} />
          <img
            src={data.image.jpgSrc}
            srcSet={data.image.jpgSrcSet}
            width={data.image.width}
            height={data.image.height}
            alt={data.image.alt}
          />
        </picture>
      </div>

      <div className="quest-card__content">
        <div className="quest-card__info-wrapper">
          <Link className="quest-card__link" to={data.link}>
            {data.title}
          </Link>
          {data.info && (
            <span className="quest-card__info">{`[${getDateLabel(data.info.date)} ${data.info.time} ${data.info.address}]`}</span>
          )}
        </div>

        <ul className="tags quest-card__tags">
          <li className="tags__item">
            <svg width="11" height="14" aria-hidden="true">
              <use xlinkHref="#icon-person" />
            </svg>
            {data.tags.people}
          </li>
          <li className="tags__item">
            <svg width="14" height="14" aria-hidden="true">
              <use xlinkHref="#icon-level" />
            </svg>
            {getLevelLabel(data.tags.level)}
          </li>
        </ul>

        {onCancel && (
          <button
            className="btn btn--accent btn--secondary quest-card__btn"
            type="button"
            onClick={() => onCancel(data.id)}
          >
            Отменить
          </button>
        )}
      </div>
    </article>
  );
};

export { QuestCardView };
