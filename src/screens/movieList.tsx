import { Link, useParams, useSearchParams } from "react-router-dom";
import { useRequest } from "../hooks/useRequest";
import type { Movie } from "../interface/movieData";

const lists = ["movie", "serial", "tv-show"];

export default function MovieList() {
  const { list = "2026" } = useParams();
  const [params, setParams] = useSearchParams();
  const page = Math.max(1, Math.floor(Number(params.get("page")) || 1));
  const query = lists.includes(list) ? { list, page } : { genre: list, page };
  const { loading, res, error } = useRequest<Movie[]>(query);

  const go = (next: number) => {
    setParams(next > 1 ? { page: String(next) } : {});
    window.scrollTo(0, 0);
  };

  return (
    <>
      {loading && <p>Загрузка…</p>}
      {error && <p>{error}</p>}
      {res && !res.data.length && <p>Здесь пока нет фильмов.</p>}
      <div className="grid">
        {res?.data.map((m) => (
          <Link className="card" key={m.token_movie} to={`/movie/${m.token_movie}`}>
            <img src={m.poster || "/not-found.webp"} alt="" loading="lazy" />
            <b>{m.name}</b>
            <small>{m.genre}</small>
            <small>{m.year}{m.rating_imdb ? `, IMDb ${m.rating_imdb}` : ""}</small>
          </Link>
        ))}
      </div>
      <nav className="pages" aria-label="Страницы">
        <button disabled={page === 1 || loading} onClick={() => go(page - 1)}>Назад</button>
        <span>Страница {page}</span>
        <button disabled={!res?.next_page} onClick={() => go(page + 1)}>Вперёд</button>
      </nav>
    </>
  );
}
