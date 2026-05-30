import { Link, Navigate, useParams } from 'react-router-dom';
import {
  AppRoutes,
  AsyncStatus,
  QuestLevels,
  QuestTypes,
} from '../../shared/constants';
import { useAppDispatch, useAppSelector } from '../../shared/hooks/redux';
import { useEffect } from 'react';
import { fetchQuestAction } from '../../store/async-actions';
import {
  selectQuestData,
  selectQuestError,
  selectQuestIsNotFound,
  selectQuestStatus,
} from '../../store/reducers/quest-slice';
import { Spinner } from '../../components/spinner/spinner';
import { toCapitalize } from '../../shared/utils';
import type { QuestLevel, QuestType } from '../../shared/types';

const QuestPage = () => {
  const params = useParams();
  const dispatch = useAppDispatch();

  const quest = useAppSelector(selectQuestData);
  const asyncStatus = useAppSelector(selectQuestStatus);
  const fetchError = useAppSelector(selectQuestError);
  const isQuestNotFound = useAppSelector(selectQuestIsNotFound);

  useEffect(() => {
    if (!params.id) {
      return;
    }

    dispatch(fetchQuestAction(params.id));
  }, [dispatch, params.id]);

  if (!params.id) {
    return <Navigate to={AppRoutes.NotFound} replace />;
  }

  if (asyncStatus !== AsyncStatus.Loading && isQuestNotFound) {
    return (
      <Navigate
        to={AppRoutes.NotFound}
        replace
        state={{ message: fetchError?.message }}
      />
    );
  }

  const formattedLevel = (level: QuestLevel) => {
    const key = toCapitalize(level);
    return QuestLevels[key].Label;
  };

  const formattedType = (type: QuestType) => Object.values(QuestTypes).find((item) => item.Value === type)?.Label;

  return (
    <main className="decorated-page quest-page">
      {asyncStatus === AsyncStatus.Loading && <Spinner />}
      {asyncStatus === AsyncStatus.Failed && fetchError && (
        <p>{fetchError.message}</p>
      )}
      {asyncStatus === AsyncStatus.Succeeded && quest && (
        <>
          <div className="decorated-page__decor" aria-hidden="true">
            <picture>
              <source type="image/webp" srcSet={quest.coverImgWebp} />
              <img src={quest.coverImg} width={1366} height={768} alt="" />
            </picture>
          </div>
          <div className="container container--size-l">
            <div className="quest-page__content">
              <h1 className="title title--size-l title--uppercase quest-page__title">
                {quest.title}
              </h1>
              <p className="subtitle quest-page__subtitle">
                <span className="visually-hidden">Жанр:</span>
                {formattedType(quest.type)}
              </p>
              <ul className="tags tags--size-l quest-page__tags">
                <li className="tags__item">
                  <svg width="11" height="14" aria-hidden="true">
                    <use xlinkHref="#icon-person" />
                  </svg>
                  {`${quest.peopleMinMax[0]}-${quest.peopleMinMax[1]} чел`}
                </li>
                <li className="tags__item">
                  <svg width="14" height="14" aria-hidden="true">
                    <use xlinkHref="#icon-level" />
                  </svg>
                  {formattedLevel(quest.level)}
                </li>
              </ul>
              <p className="quest-page__description">{quest.description}</p>
              <Link
                className="btn btn--accent btn--cta quest-page__btn"
                to={AppRoutes.BuildBookingById(quest.id)}
              >
                Забронировать
              </Link>
            </div>
          </div>
        </>
      )}
    </main>
  );
};

export { QuestPage };
