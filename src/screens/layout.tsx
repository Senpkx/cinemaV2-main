import { Suspense, useEffect, useState } from "react";
import { Link, NavLink, Outlet, ScrollRestoration, useLocation, useNavigate } from "react-router-dom";
import { Popcorn } from "lucide-react";
import Search from "../components/search";
import { load, save } from "../service/storage";

const lists = [["movie", "Фильмы"], ["serial", "Сериалы"], ["tv-show", "TV show"]];
const genres = "аниме,биография,боевик,вестерн,военный,детектив,детский,документальный,драма,игра,история,комедия,концерт,короткометражка,криминал,мелодрама,музыка,мультфильм,мюзикл,новости,приключения,реальное ТВ,семейный,спорт,ток-шоу,триллер,ужасы,фантастика,фильм-нуар,фэнтези,церемония,uhd|4k,2026".split(",");
const MONTH = 30 * 24 * 3600000;

export default function Layout() {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  // последняя страница прошлого визита, читается один раз при запуске
  const [saved] = useState(() => (pathname === "/" ? load<string>("session") : null));

  useEffect(() => {
    if (saved && saved !== "/") navigate(saved, { replace: true });
  }, [saved, navigate]);

  useEffect(() => {
    save("session", pathname + search, MONTH);
  }, [pathname, search]);

  return (
    <>
      <header>
        <Link to="/" aria-label="На главную"><Popcorn /></Link>
        <nav>
          {lists.map(([path, name]) => <NavLink key={path} to={`/list/${path}`}>{name}</NavLink>)}
        </nav>
        <Search />
      </header>
      <div className="layout">
        <aside>
          {genres.map((g) => <NavLink key={g} to={`/list/${encodeURIComponent(g)}`}>{g}</NavLink>)}
        </aside>
        <main>
          <Suspense fallback={<p>Загрузка…</p>}>
            <Outlet />
          </Suspense>
        </main>
      </div>
      <ScrollRestoration />
    </>
  );
}
