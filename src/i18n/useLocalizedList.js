import { useMemo } from 'react';
import { useLanguage } from './LanguageContext';

export function useLocalizedList(list, namespace) {
  const { t } = useLanguage();
  return useMemo(
    () => list.map((item) => ({ ...item, ...t(`${namespace}.${item.id}`) })),
    [list, namespace, t]
  );
}