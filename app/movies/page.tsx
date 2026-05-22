import MovieCard from "../../components/MovieCard";
import MovieTabs from "../../components/MovieTabs";
import { movies } from "../../data/movies";

export default function MoviesPage() {
  const soonMovies = movies.filter(movie => movie.status === "soon");
  return (
    <main className="container py-5">
      <div className="d-flex flex-wrap align-items-center gap-4 mb-4">
        <h1 className="section-title mb-0">PHIM</h1>
        <MovieTabs active="all" />
      </div>
      <p className="text-muted mb-4">Danh sách phim sắp chiếu tại hệ thống Galaxy Cinema.</p>
      <div className="row g-4">
        {soonMovies.map(movie => <div className="col-6 col-md-4 col-lg-3" key={movie.id}><MovieCard movie={movie} /></div>)}
      </div>
    </main>
  );
}
