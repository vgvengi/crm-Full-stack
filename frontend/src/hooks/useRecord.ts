import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

export function useRecord<T>(endpoint: string, id?: string) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();
    setError(false);

    (async () => {
      try {
        const res = await apiFetch(`/${endpoint}/${id}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`Server error (${res.status})`);
        setData(await res.json());
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        console.error(err);
        setError(true);
      }
    })();

    return () => controller.abort();
  }, [endpoint, id, reloadKey]);

  return { data, error, reload: () => setReloadKey((k) => k + 1) };
}
