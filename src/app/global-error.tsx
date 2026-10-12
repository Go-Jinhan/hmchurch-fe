'use client';

import { useEffect } from 'react';
import { reportBrowserError } from '@/lib/monitoring/browser';

export default function GlobalError({ error, unstable_retry }: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => { reportBrowserError(error); }, [error]);
  return (
    <html lang="ko">
      <body>
        <h1>잠시 문제가 발생했습니다.</h1>
        <p>잠시 후 다시 시도해 주세요.</p>
        <button onClick={() => unstable_retry()}>다시 시도</button>
      </body>
    </html>
  );
}
