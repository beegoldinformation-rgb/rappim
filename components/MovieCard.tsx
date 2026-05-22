import Link from "next/link";
import type { Movie } from "../data/movies";

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <div className="movie-card">
      <div className="poster-wrap">
        <img src={movie.poster} alt={movie.title} className="poster" />
        <span className="age-badge">{movie.age}</span>
        <span className="rating">⭐ {movie.rating}</span>
        <div className="poster-actions">
          <Link href="/booking" className="btn btn-orange">🎟 Mua vé</Link>
          <button className="btn btn-outline-light">▶ Trailer</button>
        </div>
      </div>
      <h5 className="mt-3 mb-1 fs-6 fw-semibold">{movie.title}</h5>
      <p className="small text-muted mb-0">{movie.genre} • Khởi chiếu {movie.date}</p>
    </div>
  );
}
