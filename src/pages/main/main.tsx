import { useMemo, useState } from 'react';
import { QuestCardView } from '../../components/quest-card-view/quest-card-view';
import { adaptQuestPreviewToCard } from '../../shared/data-adapters';
import { useAppSelector } from '../../shared/hooks/redux';
import {
  selectQuestsListData,
  selectQuestsListStatus,
} from '../../store/reducers/quests-list-slice';
import {
  AsyncStatus,
  FilterQuestLevels,
  FilterQuestTypes,
} from '../../shared/constants';
import { QuestFilterTabs } from '../../components/quest-filter-tabs';
import { filterLevelTabItems, filterTypeTabItems } from './filter-tabs-config';
import type { FilterQuestType, FilterQuestLevel } from '../../shared/types';

const MainPage = () => {
  const questsList = useAppSelector(selectQuestsListData);
  const asyncStatus = useAppSelector(selectQuestsListStatus);

  const [filterType, setFilterType] = useState<FilterQuestType>(
    FilterQuestTypes.All.Value,
  );
  const [filterLevel, setFilterLevel] = useState<FilterQuestLevel>(
    FilterQuestLevels.All.Value,
  );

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
              group="type"
              items={filterTypeTabItems}
              activeTab={filterType}
              onChange={setFilterType}
            />
            <QuestFilterTabs<FilterQuestLevel>
              title="Сложность"
              group="level"
              items={filterLevelTabItems}
              activeTab={filterLevel}
              onChange={setFilterLevel}
            />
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
