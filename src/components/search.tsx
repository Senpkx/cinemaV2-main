import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { request } from "../service/axios";
import type { Movie } from "../interface/movieData";

export default function Search() {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const text = value.trim();
    if (!text) return;
    const match = text.match(/^(.*?)(?:\s+(\d{4}))?$/);
    setLoading(true);
    setError("");
    try {
      const res = await request<Movie>(match ? { name: match[1], year: match[2] } : { name: text });
      setValue("");
      navigate(`/movie/${res.data.token_movie}`);
    } catch {
      setError("Фильм не найден. Проверьте название.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="search" onSubmit={submit}>
      <input value={value} onChange={(e) => setValue(e.target.value)} placeholder="Название фильма и год" aria-label="Поиск фильма" />
      <button disabled={!value.trim() || loading}>{loading ? "Ищем…" : "Найти"}</button>
      {error && <small role="alert">{error}</small>}
    </form>
  );
}
