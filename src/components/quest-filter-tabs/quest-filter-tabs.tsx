import { useId } from 'react';
import type { QuestFilterTabItem } from '../../shared/types';

type QuestFilterTabsProps<T> = {
  title: string;
  group: string;
  items: QuestFilterTabItem<T>[];
  activeTab: T;
  onChange: (label: T) => void;
};

const QuestFilterTabs = <T extends string>({
  title,
  group,
  items,
  activeTab,
  onChange,
}: QuestFilterTabsProps<T>) => {
  const id = useId();

  return (
    <fieldset className="filter__section">
      <legend className="visually-hidden">{title}</legend>
      <ul className="filter__list">
        {items.map((item) => (
          <li className="filter__item" key={item.label}>
            <input
              type="radio"
              name={group}
              id={`${item.label}-${id}`}
              checked={item.label === activeTab}
              onChange={() => onChange(item.label)}
            />
            <label className="filter__label" htmlFor={`${item.label}-${id}`}>
              {item.icon && (
                <svg
                  className="filter__icon"
                  width={item.icon.width}
                  height={item.icon.height}
                  aria-hidden="true"
                >
                  <use xlinkHref={item.icon.sprite} />
                </svg>
              )}
              <span className="filter__label-text">{item.text}</span>
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  );
};

export { QuestFilterTabs };
