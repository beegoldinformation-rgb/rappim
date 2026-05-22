import Link from "next/link";

export default function LoginSuccessPage() {
  return (
    <main className="auth-page py-5">
      <section className="success-card mx-auto text-center shadow-lg">
        <div className="success-icon">✓</div>
        <h1 className="fw-bold">Đăng nhập thành công</h1>
        <p className="text-muted fs-5">Chào mừng bạn quay lại Galaxy Cinema. Bạn có thể tiếp tục đặt vé hoặc xem phim đang chiếu.</p>
        <div className="d-flex gap-3 justify-content-center flex-wrap mt-4">
          <Link href="/booking" className="btn btn-orange btn-lg">Mua vé ngay</Link>
          <Link href="/movies/now-showing" className="btn btn-outline-orange btn-lg">Xem phim</Link>
        </div>
      </section>
    </main>
  );
}
