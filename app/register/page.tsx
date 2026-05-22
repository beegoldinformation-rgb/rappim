import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="auth-page py-5">
      <section className="auth-card mx-auto shadow-lg">
        <div className="text-end"><Link href="/login" className="close-demo text-decoration-none">×</Link></div>
        <div className="login-mascot">🍿🎬⭐</div>
        <h1 className="text-center fw-bold mb-2">Tạo Tài Khoản Galaxy</h1>
        <p className="text-center text-muted mb-4">Đăng ký nhanh để nhận ưu đãi vé phim và tích điểm thành viên.</p>
        <label className="form-label fw-semibold">Họ và tên</label>
        <input className="form-control form-control-lg mb-3" placeholder="Nhập họ tên" />
        <label className="form-label fw-semibold">Email</label>
        <input className="form-control form-control-lg mb-3" type="email" placeholder="Nhập Email" />
        <label className="form-label fw-semibold">Mật khẩu</label>
        <input className="form-control form-control-lg mb-4" type="password" placeholder="Tạo mật khẩu" />
        <Link className="btn btn-orange btn-lg w-100 text-uppercase fw-bold" href="/register/success">Đăng ký</Link>
        <p className="text-center mt-4">Đã có tài khoản? <Link href="/login" className="text-warning fw-bold">Đăng nhập</Link></p>
      </section>
    </main>
  );
}
