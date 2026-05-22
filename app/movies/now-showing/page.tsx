import MovieCard from "../../../components/MovieCard";
import MovieTabs from "../../../components/MovieTabs";
import { movies } from "../../../data/movies";

export default function NowShowingPage() {
  const list = movies.filter(movie => movie.status === "now");
  return (
    <main className="container py-5">
      <div className="d-flex flex-wrap align-items-center gap-4 mb-4">
        <h1 className="section-title mb-0">ĐANG CHIẾU</h1>
        <MovieTabs active="now" />
      </div>
      <div className="row g-4">
        {list.map(movie => <div className="col-6 col-md-4 col-lg-3" key={movie.id}><MovieCard movie={movie} /></div>)}
      </div>
    </main>
  );
}
