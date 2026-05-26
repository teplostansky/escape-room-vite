import { Link } from 'react-router-dom';
import { BookingDate } from '../../mocks/types';

export type QuestCardData = {
  id: string;
  title: string;
  link: string;
  image: {
    jpgSrc: string;
    jpgSrcSet: string;
    webpSrcSet: string;
    alt: string;
    width: number;
    height: number;
  };
  tags: { people: string; level: string };
  info?: { date: BookingDate; time: string; address: string };
};

type QuestCardViewProps = {
  data: QuestCardData;
  onCancel?: (id: string) => void;
};

const QuestCardView = ({ data, onCancel }: QuestCardViewProps) => (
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
          <span className="quest-card__info">{`[${data.info.date === 'today' ? 'сегодня' : 'завтра'} ${data.info.time} ${data.info.address}]`}</span>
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
          {data.tags.level}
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

export { QuestCardView };
