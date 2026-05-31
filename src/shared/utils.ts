import { type HttpError } from './http-error';

export const toCapitalize = <T extends string>(value: T): Capitalize<T> =>
  `${value.charAt(0).toUpperCase() + value.slice(1)}` as Capitalize<T>;

export const formatFetchErrorMessage = (error: HttpError): string => {
  const statusPrefix = error.status ? `Error ${error.status}: ` : '';
  return `${statusPrefix}${error.message}`;
};
