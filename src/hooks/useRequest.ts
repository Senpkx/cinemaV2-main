import { useEffect, useState } from "react";
import { request, type Query } from "../service/axios";
import { load, save } from "../service/storage";
import type { ApiResponse } from "../interface/movieData";

type State<T> = { key: string; res?: ApiResponse<T>; error?: string };

export function useRequest<T>(query: Query) {
  const key = "api:" + JSON.stringify(query);
  const [state, setState] = useState<State<T>>({ key: "" });

  useEffect(() => {
    const controller = new AbortController();
    const cached = load<ApiResponse<T>>(key);
    const promise = cached
      ? Promise.resolve(cached)
      : request<T>(JSON.parse(key.slice(4)), controller.signal);
    promise
      .then((res) => {
        if (controller.signal.aborted) return;
        if (!cached) save(key, res);
        setState({ key, res });
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setState({ key, error: "Не удалось загрузить. Обновите страницу или выберите другой раздел." });
      });
    return () => controller.abort();
  }, [key]);

  const ready = state.key === key;
  return { loading: !ready, res: ready ? state.res : undefined, error: ready ? state.error : undefined };
}
