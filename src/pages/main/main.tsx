import { useEffect, useMemo, useState } from 'react';
import { QuestCardView } from '../../components/quest-card-view/quest-card-view';
import { QuestFilterTabs } from '../../components/quest-filter-tabs/quest-filter-tabs';
import { Spinner } from '../../components/spinner/spinner';
import {
  AsyncStatus,
  FilterGroups,
  FilterQuestLevels,
  FilterQuestTypes,
} from '../../shared/constants';
import { adaptQuestPreviewToCard } from '../../shared/data-adapters';
import { useAppDispatch, useAppSelector } from '../../shared/hooks/redux';
import type { FilterQuestLevel, FilterQuestType } from '../../shared/types';
import { fetchQuestsListAction } from '../../store/async-actions';
import {
  selectQuestsListData,
  selectQuestsListStatus,
} from '../../store/reducers/quests-list-slice';
import { filterLevelTabItems, filterTypeTabItems } from './filter-tabs-config';

const MainPage = () => {
  const dispatch = useAppDispatch();
  const questsList = useAppSelector(selectQuestsListData);
  const asyncStatus = useAppSelector(selectQuestsListStatus);

  const [filterType, setFilterType] = useState<FilterQuestType>(
    FilterQuestTypes.All.Value,
  );
  const [filterLevel, setFilterLevel] = useState<FilterQuestLevel>(
    FilterQuestLevels.All.Value,
  );

  useEffect(() => {
    dispatch(fetchQuestsListAction());
  }, [dispatch]);

  const filteredQuests = useMemo(() => {
    if (asyncStatus !== AsyncStatus.Succeeded) {
      return [];
    }

    return questsList.filter((quest) => {
      const typeMatch =
        filterType === FilterQuestTypes.All.Value || quest.type === filterType;
      const levelMatch =
        filterLevel === FilterQuestLevels.All.Value ||
        quest.level === filterLevel;
      return typeMatch && levelMatch;
    });
  }, [asyncStatus, filterLevel, filterType, questsList]);

  const handleRetry = () => {
    dispatch(fetchQuestsListAction());
  };

  const handleResetFilters = () => {
    setFilterType(FilterQuestTypes.All.Value);
    setFilterLevel(FilterQuestLevels.All.Value);
  };

  const getMainContent = () => {
    if (
      asyncStatus === AsyncStatus.Idle ||
      asyncStatus === AsyncStatus.Loading
    ) {
      return <Spinner />;
    }

    if (asyncStatus === AsyncStatus.Failed) {
      return (
        <>
          <p>Не удалось загрузить квесты. Попробуйте обновить страницу</p>
          <button
            className="btn btn--secondary"
            type="button"
            onClick={handleRetry}
          >
            Повторить
          </button>
        </>
      );
    }

    if (questsList.length === 0) {
      return <p>Пока нет ни одного квеста. Загляните позже</p>;
    }

    if (filteredQuests.length === 0) {
      return (
        <>
          <p>По выбранным фильтрам ничего не найдено</p>
          <button
            className="btn btn--secondary"
            type="button"
            onClick={handleResetFilters}
          >
            Сбросить фильтры
          </button>
        </>
      );
    }

    return (
      <div className="cards-grid">
        {filteredQuests.map((quest) => (
          <QuestCardView key={quest.id} data={adaptQuestPreviewToCard(quest)} />
        ))}
      </div>
    );
  };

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
          <form className="filter">
            <QuestFilterTabs<FilterQuestType>
              title="Тематика"
              group={FilterGroups.Type}
              items={filterTypeTabItems}
              activeTab={filterType}
              onChange={setFilterType}
            />
            <QuestFilterTabs<FilterQuestLevel>
              title="Сложность"
              group={FilterGroups.Level}
              items={filterLevelTabItems}
              activeTab={filterLevel}
              onChange={setFilterLevel}
            />
          </form>
        </div>
        <h2 className="title visually-hidden">Выберите квест</h2>
        {getMainContent()}
      </div>
    </main>
  );
};

export { MainPage };
