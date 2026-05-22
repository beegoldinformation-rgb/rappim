import MovieCard from "../../../components/MovieCard";
import MovieTabs from "../../../components/MovieTabs";
import { movies, cities } from "../../../data/movies";

export default function NationwidePage() {
  return (
    <main className="container py-5">
      <div className="d-flex flex-wrap align-items-center gap-4 mb-4">
        <h1 className="section-title mb-0">TOÀN QUỐC</h1>
        <MovieTabs active="nationwide" />
      </div>
      <div className="city-filter mb-4">{cities.slice(0, 8).map(city => <span key={city}>{city}</span>)}</div>
      <div className="row g-4">
        {movies.map(movie => <div className="col-6 col-md-4 col-lg-3" key={movie.id}><MovieCard movie={movie} /></div>)}
      </div>
    </main>
  );
}
