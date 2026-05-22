import Link from "next/link";
import { movies } from "../data/movies";

export default function OrderSummary({ seats = ["H10", "H11"], foodTotal = 0, nextHref = "/booking/food", nextLabel = "Tiếp tục" }: { seats?: string[]; foodTotal?: number; nextHref?: string; nextLabel?: string }) {
  const activeMovie = movies[2];
  const ticketTotal = seats.length * 85000;
  const total = ticketTotal + foodTotal;
  return (
    <aside className="order-card bg-white sticky-top" style={{top: 100}}>
      <div className="d-flex gap-3 align-items-start">
        <img className="summary-poster" src={activeMovie.poster} alt={activeMovie.title} />
        <div>
          <h5>{activeMovie.title}</h5>
          <p className="text-muted mb-1">2D Lồng Tiếng</p>
        </div>
      </div>
      <div className="mt-4">
        <p className="fw-bold mb-1">Galaxy Nguyễn Du - RẠP 2</p>
        <p className="text-muted">Suất: <strong>10:00</strong> - Thứ Bảy, 23/05/2026</p>
        <p>Ghế: <strong>{seats.length ? seats.join(", ") : "Chưa chọn"}</strong></p>
        <p>Bắp nước: <strong>{foodTotal ? foodTotal.toLocaleString("vi-VN") + " đ" : "Chưa chọn"}</strong></p>
      </div>
      <hr />
      <div className="d-flex justify-content-between fw-bold fs-5"><span>Tổng cộng</span><span className="text-warning">{total.toLocaleString("vi-VN")} đ</span></div>
      <Link href={nextHref} className="btn btn-orange w-100 mt-4">{nextLabel}</Link>
    </aside>
  );
}
