import { useEffect, useState } from 'react';

export function useResumeAvailable(resumeUrl: string): boolean {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    if (!resumeUrl) {
      setAvailable(false);
      return;
    }

    let cancelled = false;
    fetch(resumeUrl, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const ct = (res.headers.get('content-type') || '').toLowerCase();
        // Vite dev/preview falls back to text/html for missing static files
        const isPdfOrDoc =
          res.ok && !ct.includes('text/html') && (ct.includes('pdf') || ct.includes('octet-stream'));
        setAvailable(isPdfOrDoc);
      })
      .catch(() => {
        if (!cancelled) setAvailable(false);
      });

    return () => {
      cancelled = true;
    };
  }, [resumeUrl]);

  return available;
}
