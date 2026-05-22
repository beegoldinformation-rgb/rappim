import Link from "next/link";

export default function RegisterSuccessPage() {
  return (
    <main className="auth-page py-5">
      <section className="success-card mx-auto text-center shadow-lg">
        <div className="success-icon">✓</div>
        <h1 className="fw-bold">Đăng ký thành công</h1>
        <p className="text-muted fs-5">Tài khoản Galaxy Stars của bạn đã được tạo. Hãy đăng nhập để bắt đầu đặt vé.</p>
        <Link href="/login" className="btn btn-orange btn-lg mt-3">Đăng nhập ngay</Link>
      </section>
    </main>
  );
}
