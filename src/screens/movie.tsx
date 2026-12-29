import { useParams } from "react-router-dom";
import { useRequest } from "../hooks/useRequest";
import type { Movie } from "../interface/movieData";

export default function MoviePage() {
  const { id } = useParams();
  const { loading, res, error } = useRequest<Movie>({ token_movie: id });
  if (loading) return <p>Загрузка…</p>;
  if (!res) return <p>{error}</p>;
  const m = res.data;
  return (
    <article className="movie">
      <div className="info">
        <img src={m.poster || "/not-found.webp"} alt="" />
        <div>
          <h1>{m.name}</h1>
          <p>{m.year}{m.age_restrictions ? `, ${m.age_restrictions}+` : ""}</p>
          <p>{m.genre}</p>
          <p>{m.description}</p>
          {!!m.rating_imdb && <p>IMDb: {m.rating_imdb}</p>}
          {!!m.rating_kp && <p>KP: {m.rating_kp}</p>}
          {m.rating_mpaa && <p>MPAA: {m.rating_mpaa}</p>}
        </div>
      </div>
      {m.iframe && <iframe src={m.iframe} title={m.name} allowFullScreen />}
    </article>
  );
}
