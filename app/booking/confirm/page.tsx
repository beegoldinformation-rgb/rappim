import Link from "next/link";
import BookingSteps from "../../../components/BookingSteps";

export default function ConfirmPage() {
  return (
    <main className="bg-light py-4 min-vh-100">
      <BookingSteps active="confirm" />
      <section className="container">
        <div className="success-card mx-auto text-center shadow-sm">
          <div className="success-icon">✓</div>
          <h1 className="fw-bold">Đặt vé thành công</h1>
          <p className="text-muted fs-5">Mã vé của bạn là <strong>GALAXY-230526</strong>. Vui lòng đưa mã này tại quầy để nhận vé.</p>
          <div className="ticket-demo text-start mx-auto">
            <p><strong>Phim:</strong> Star Wars: Mandalorian Và Grogu</p>
            <p><strong>Rạp:</strong> Galaxy Nguyễn Du - RẠP 2</p>
            <p><strong>Suất:</strong> 10:00 - Thứ Bảy, 23/05/2026</p>
            <p><strong>Ghế:</strong> H10, H11</p>
          </div>
          <Link href="/" className="btn btn-orange btn-lg mt-4">Về trang chủ</Link>
        </div>
      </section>
    </main>
  );
}
