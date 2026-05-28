import { useLocation } from 'react-router-dom';

type PayloadRecord = Record<string, unknown>

function useRoutePayload<T extends PayloadRecord>(
  key: keyof T,
): T[keyof T] | undefined;

function useRoutePayload<T extends PayloadRecord>(
  key: keyof T,
  fallback: T[keyof T],
): T[keyof T];

function useRoutePayload<T extends PayloadRecord>(
  key: keyof T,
  fallback?: T[keyof T],
): T[keyof T] | undefined {
  const location = useLocation();
  const state = location.state as T | null;

  return state?.[key] ?? fallback;
}

export { useRoutePayload };
