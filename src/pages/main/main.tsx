import { useMemo, useState } from 'react';
import { QuestCardView } from '../../components/quest-card-view/quest-card-view';
import { adaptQuestPreviewToCard } from '../../shared/data-adapters';
import { useAppSelector } from '../../shared/hooks/redux';
import {
  selectQuestsListData,
  selectQuestsListStatus,
} from '../../store/reducers/quests-list-slice';
import type { QuestLevel, QuestType } from '../../shared/types';
import { AsyncStatus } from '../../shared/constants';

type FilterQuestLevel = QuestLevel | 'all';
type FilterQuestType = QuestType | 'all';

const QuestTypeFilterTabs = () => {
  console.log();

  return (
    <fieldset className="filter__section">
      <legend className="visually-hidden">Тематика</legend>
      <ul className="filter__list">
        <li className="filter__item">
          <input type="radio" name="type" id="all" defaultChecked />
          <label className="filter__label" htmlFor="all">
            <svg
              className="filter__icon"
              width="26"
              height="30"
              aria-hidden="true"
            >
              <use xlinkHref="#icon-all-quests" />
            </svg>
            <span className="filter__label-text">Все квесты</span>
          </label>
        </li>
        <li className="filter__item">
          <input type="radio" name="type" id="adventure" />
          <label className="filter__label" htmlFor="adventure">
            <svg
              className="filter__icon"
              width="36"
              height="30"
              aria-hidden="true"
            >
              <use xlinkHref="#icon-adventure" />
            </svg>
            <span className="filter__label-text">Приключения</span>
          </label>
        </li>
        <li className="filter__item">
          <input type="radio" name="type" id="horror" />
          <label className="filter__label" htmlFor="horror">
            <svg
              className="filter__icon"
              width="30"
              height="30"
              aria-hidden="true"
            >
              <use xlinkHref="#icon-horror" />
            </svg>
            <span className="filter__label-text">Ужасы</span>
          </label>
        </li>
        <li className="filter__item">
          <input type="radio" name="type" id="mystic" />
          <label className="filter__label" htmlFor="mystic">
            <svg
              className="filter__icon"
              width="30"
              height="30"
              aria-hidden="true"
            >
              <use xlinkHref="#icon-mystic" />
            </svg>
            <span className="filter__label-text">Мистика</span>
          </label>
        </li>
        <li className="filter__item">
          <input type="radio" name="type" id="detective" />
          <label className="filter__label" htmlFor="detective">
            <svg
              className="filter__icon"
              width="40"
              height="30"
              aria-hidden="true"
            >
              <use xlinkHref="#icon-detective" />
            </svg>
            <span className="filter__label-text">Детектив</span>
          </label>
        </li>
        <li className="filter__item">
          <input type="radio" name="type" id="sciFi" />
          <label className="filter__label" htmlFor="sciFi">
            <svg
              className="filter__icon"
              width="28"
              height="30"
              aria-hidden="true"
            >
              <use xlinkHref="#icon-sci-fi" />
            </svg>
            <span className="filter__label-text">Sci-fi</span>
          </label>
        </li>
      </ul>
    </fieldset>
  );
};

const MainPage = () => {
  const questsList = useAppSelector(selectQuestsListData);
  const asyncStatus = useAppSelector(selectQuestsListStatus);

  const [filterType, setFilterType] = useState<FilterQuestType>('horror');
  const [filterLevel, setFilterLevel] = useState<FilterQuestLevel>('hard');

  const filteredQuests = useMemo(() => {
    if (asyncStatus !== AsyncStatus.Succeeded) {
      return [];
    }

    return questsList.filter((quest) => {
      const typeMatch = filterType === 'all' || quest.type === filterType;
      const levelMatch = filterLevel === 'all' || quest.level === filterLevel;
      return typeMatch && levelMatch;
    });
  }, [asyncStatus, filterLevel, filterType, questsList]);

  return (
    <main className="page-content">
      <div className="container">
        <div className="page-content__title-wrapper">
          <h1 className="subtitle page-content__subtitle">
            квесты в Санкт-Петербурге
          </h1>
          <h2 className="title title--size-m page-content__title">
            Выберите тематику
          </h2>
        </div>
        <div className="page-content__item">
          <form className="filter" action="#" method="get">
            <QuestTypeFilterTabs />
            {/*<fieldset className="filter__section">
            <legend className="visually-hidden">Тематика</legend>
            <ul className="filter__list">
              <li className="filter__item">
                <input type="radio" name="type" id="all" defaultChecked />
                <label className="filter__label" htmlFor="all">
                  <svg
                    className="filter__icon"
                    width="26"
                    height="30"
                    aria-hidden="true"
                  >
                    <use xlinkHref="#icon-all-quests" />
                  </svg>
                  <span className="filter__label-text">Все квесты</span>
                </label>
              </li>
              <li className="filter__item">
                <input type="radio" name="type" id="adventure" />
                <label className="filter__label" htmlFor="adventure">
                  <svg
                    className="filter__icon"
                    width="36"
                    height="30"
                    aria-hidden="true"
                  >
                    <use xlinkHref="#icon-adventure" />
                  </svg>
                  <span className="filter__label-text">Приключения</span>
                </label>
              </li>
              <li className="filter__item">
                <input type="radio" name="type" id="horror" />
                <label className="filter__label" htmlFor="horror">
                  <svg
                    className="filter__icon"
                    width="30"
                    height="30"
                    aria-hidden="true"
                  >
                    <use xlinkHref="#icon-horror" />
                  </svg>
                  <span className="filter__label-text">Ужасы</span>
                </label>
              </li>
              <li className="filter__item">
                <input type="radio" name="type" id="mystic" />
                <label className="filter__label" htmlFor="mystic">
                  <svg
                    className="filter__icon"
                    width="30"
                    height="30"
                    aria-hidden="true"
                  >
                    <use xlinkHref="#icon-mystic" />
                  </svg>
                  <span className="filter__label-text">Мистика</span>
                </label>
              </li>
              <li className="filter__item">
                <input type="radio" name="type" id="detective" />
                <label className="filter__label" htmlFor="detective">
                  <svg
                    className="filter__icon"
                    width="40"
                    height="30"
                    aria-hidden="true"
                  >
                    <use xlinkHref="#icon-detective" />
                  </svg>
                  <span className="filter__label-text">Детектив</span>
                </label>
              </li>
              <li className="filter__item">
                <input type="radio" name="type" id="sciFi" />
                <label className="filter__label" htmlFor="sciFi">
                  <svg
                    className="filter__icon"
                    width="28"
                    height="30"
                    aria-hidden="true"
                  >
                    <use xlinkHref="#icon-sci-fi" />
                  </svg>
                  <span className="filter__label-text">Sci-fi</span>
                </label>
              </li>
            </ul>
          </fieldset>*/}
            <fieldset className="filter__section">
              <legend className="visually-hidden">Сложность</legend>
              <ul className="filter__list">
                <li className="filter__item">
                  <input type="radio" name="level" id="any" defaultChecked />
                  <label className="filter__label" htmlFor="any">
                    <span className="filter__label-text">Любой</span>
                  </label>
                </li>
                <li className="filter__item">
                  <input type="radio" name="level" id="easy" />
                  <label className="filter__label" htmlFor="easy">
                    <span className="filter__label-text">Лёгкий</span>
                  </label>
                </li>
                <li className="filter__item">
                  <input type="radio" name="level" id="middle" />
                  <label className="filter__label" htmlFor="middle">
                    <span className="filter__label-text">Средний</span>
                  </label>
                </li>
                <li className="filter__item">
                  <input type="radio" name="level" id="hard" />
                  <label className="filter__label" htmlFor="hard">
                    <span className="filter__label-text">Сложный</span>
                  </label>
                </li>
              </ul>
            </fieldset>
          </form>
        </div>
        <h2 className="title visually-hidden">Выберите квест</h2>
        <div className="cards-grid">
          {filteredQuests.map((quest) => (
            <QuestCardView
              key={quest.id}
              data={adaptQuestPreviewToCard(quest)}
            />
          ))}
        </div>
      </div>
    </main>
  );
};

export { MainPage };
