import axios from "axios";
import type { ApiResponse } from "../interface/movieData";

const api = axios.create({
  baseURL: "https://api.apbugall.org",
  timeout: 10000,
});

export type Query = {
  list?: string;
  genre?: string;
  name?: string;
  year?: string;
  token_movie?: string;
  page?: number;
};

export async function request<T>(
  { genre, page, ...rest }: Query,
  signal?: AbortSignal,
) {
  const q = new URLSearchParams({ token: import.meta.env.VITE_API_TOKEN });
  if (genre === "uhd|4k") q.set("uhd", "true");
  else if (genre === "2026") q.set("year", "2026");
  else if (genre) q.set("genre", genre);
  Object.entries(rest).forEach(([key, value]) => value && q.set(key, value));
  if (page && page > 1) q.set("page", String(page));
  // API ожидает пустой list при фильтрации по жанру
  const url = `/?${q}${genre && !rest.list ? "&list" : ""}`;
  const { data } = await api.get<ApiResponse<T>>(url, { signal });
  if (data.status === "error" || !data.data)
    throw new Error("Ничего не найдено");
  return data;
}
