import { useMemo } from 'react';

export function useTitleLimit(title: string | undefined, limit: number) {
  const limitedTitle = useMemo(() => {
    if (title && title.length > limit) {
      return title.slice(0, limit - 3).concat('...');
    }
    return title;
  }, [title, limit]);

  return limitedTitle;
}
