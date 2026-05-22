import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="auth-page py-5">
      <section className="auth-card mx-auto shadow-lg">
        <div className="text-end"><Link href="/" className="close-demo text-decoration-none">×</Link></div>
        <div className="login-mascot">🎩🐻🎟️</div>
        <h1 className="text-center fw-bold mb-2">Đăng Nhập Tài Khoản</h1>
        <p className="text-center text-muted mb-4">Đăng nhập để đặt vé, tích điểm Stars và quản lý lịch sử giao dịch.</p>
        <form>
          <label className="form-label fw-semibold">Email</label>
          <input className="form-control form-control-lg mb-3" type="email" placeholder="Nhập Email" />
          <label className="form-label fw-semibold">Mật khẩu</label>
          <div className="password-wrap mb-4">
            <input className="form-control form-control-lg" type="password" placeholder="Nhập Mật Khẩu" />
            <span>🙈</span>
          </div>
          <Link className="btn btn-orange btn-lg w-100 text-uppercase fw-bold" href="/login/success">Đăng nhập</Link>
        </form>
        <p className="mt-4 mb-4 fs-5">Quên mật khẩu?</p>
        <hr />
        <p className="text-center fs-5 mt-4 mb-2">Bạn chưa có tài khoản?</p>
        <Link className="btn btn-outline-orange btn-lg w-100" href="/register">Đăng ký</Link>
      </section>
    </main>
  );
}
