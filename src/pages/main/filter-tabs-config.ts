import { FilterQuestLevels, FilterQuestTypes } from '../../shared/constants';
import type {
  FilterQuestLevel,
  FilterQuestType,
  QuestFilterTabItem,
} from '../../shared/types';
import { toCapitalize } from '../../shared/utils';

export const filterTypeTabItems: QuestFilterTabItem<FilterQuestType>[] = [
  {
    label: FilterQuestTypes.All.Value,
    text: toCapitalize(FilterQuestTypes.All.Label),
    icon: { width: 26, height: 30, sprite: '#icon-all-quests' },
  },
  {
    label: FilterQuestTypes.Adventures.Value,
    text: toCapitalize(FilterQuestTypes.Adventures.Label),
    icon: { width: 36, height: 30, sprite: '#icon-adventure' },
  },
  {
    label: FilterQuestTypes.Horror.Value,
    text: toCapitalize(FilterQuestTypes.Horror.Label),
    icon: { width: 30, height: 30, sprite: '#icon-horror' },
  },
  {
    label: FilterQuestTypes.Mystic.Value,
    text: toCapitalize(FilterQuestTypes.Mystic.Label),
    icon: { width: 30, height: 30, sprite: '#icon-mystic' },
  },
  {
    label: FilterQuestTypes.Detective.Value,
    text: toCapitalize(FilterQuestTypes.Detective.Label),
    icon: { width: 40, height: 30, sprite: '#icon-detective' },
  },
  {
    label: FilterQuestTypes.SciFi.Value,
    text: toCapitalize(FilterQuestTypes.SciFi.Label),
    icon: { width: 28, height: 30, sprite: '#icon-sci-fi' },
  },
];

export const filterLevelTabItems: QuestFilterTabItem<FilterQuestLevel>[] = [
  {
    label: FilterQuestLevels.All.Value,
    text: toCapitalize(FilterQuestLevels.All.Label),
  },
  {
    label: FilterQuestLevels.Easy.Value,
    text: toCapitalize(FilterQuestLevels.Easy.Label),
  },
  {
    label: FilterQuestLevels.Medium.Value,
    text: toCapitalize(FilterQuestLevels.Medium.Label),
  },
  {
    label: FilterQuestLevels.Hard.Value,
    text: toCapitalize(FilterQuestLevels.Hard.Label),
  },
];
