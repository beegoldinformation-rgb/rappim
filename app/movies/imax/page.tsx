import MovieCard from "../../../components/MovieCard";
import MovieTabs from "../../../components/MovieTabs";
import { movies } from "../../../data/movies";

export default function ImaxPage() {
  const list = movies.filter(movie => movie.format === "IMAX");
  return (
    <main className="container py-5">
      <div className="d-flex flex-wrap align-items-center gap-4 mb-4">
        <h1 className="section-title mb-0">PHIM IMAX</h1>
        <MovieTabs active="imax" />
      </div>
      <section className="imax-banner mb-4"><h2>Trải nghiệm màn hình siêu lớn, âm thanh sống động</h2><p>Danh sách phim đang có suất chiếu IMAX trong hệ thống.</p></section>
      <div className="row g-4">
        {list.map(movie => <div className="col-6 col-md-4 col-lg-3" key={movie.id}><MovieCard movie={movie} /></div>)}
      </div>
    </main>
  );
}
