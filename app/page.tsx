import MovieCard from "../components/MovieCard";
import MovieTabs from "../components/MovieTabs";
import QuickBooking from "../components/QuickBooking";
import { movies } from "../data/movies";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-card shadow-sm">
          <div>
            <p className="badge text-bg-primary mb-3">Khởi chiếu tại rạp 22.05.2026</p>
            <h1 className="hero-title">SUẤT CHIẾU<br/>ĐẶC BIỆT</h1>
            <p className="lead text-primary fw-semibold">Cả ngày 16 & 17.05.2026</p>
          </div>
          <div className="display-1">🎬🚗</div>
        </div>
      </section>
      <QuickBooking />
      <section className="container mt-5">
        <div className="d-flex flex-wrap align-items-center gap-4 mb-4">
          <h2 className="section-title mb-0">PHIM</h2>
          <MovieTabs active="now" />
        </div>
        <div className="row g-4">
          {movies.slice(0,4).map(movie => <div className="col-6 col-md-3" key={movie.id}><MovieCard movie={movie} /></div>)}
        </div>
      </section>
    </main>
  );
}
