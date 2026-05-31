import type { QuestCardData, QuestPreview, QuestReservation } from './types';
import { AppRoutes, QuestCardImageSize } from './constants';

export const adaptQuestPreviewToCard = (
  quest: QuestPreview,
): QuestCardData => ({
  id: quest.id,
  title: quest.title,
  link: AppRoutes.BuildQuestById(quest.id),
  image: {
    jpgSrc: quest.previewImg,
    jpgSrcSet: quest.previewImg,
    webpSrcSet: quest.previewImgWebp,
    alt: quest.title,
    width: QuestCardImageSize.Width,
    height: QuestCardImageSize.Height,
  },
  tags: {
    people: `${quest.peopleMinMax[0]} - ${quest.peopleMinMax[1]} чел`,
    level: quest.level,
  },
});

export const adaptQuestReservationToCard = (
  quest: QuestReservation,
): QuestCardData => ({
  id: quest.id,
  title: quest.quest.title,
  link: AppRoutes.BuildQuestById(quest.quest.id),
  image: {
    jpgSrc: quest.quest.previewImg,
    jpgSrcSet: quest.quest.previewImg,
    webpSrcSet: quest.quest.previewImgWebp,
    alt: quest.quest.title,
    width: QuestCardImageSize.Width,
    height: QuestCardImageSize.Height,
  },
  tags: {
    people: `${quest.peopleCount} чел`,
    level: quest.quest.level,
  },
  info: {
    date: quest.date,
    time: quest.time,
    address: quest.location.address,
  },
});
