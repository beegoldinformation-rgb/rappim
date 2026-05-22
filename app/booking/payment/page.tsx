import BookingSteps from "../../../components/BookingSteps";
import OrderSummary from "../../../components/OrderSummary";

export default function PaymentPage() {
  return (
    <main className="bg-light py-4 min-vh-100">
      <BookingSteps active="payment" />
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-8">
            <section className="booking-box">
              <h2 className="fw-bold mb-4">Thanh toán</h2>
              <div className="payment-grid">
                <label className="payment-method active"><input type="radio" defaultChecked /> Ví điện tử MoMo</label>
                <label className="payment-method"><input type="radio" /> Thẻ ATM nội địa</label>
                <label className="payment-method"><input type="radio" /> Thẻ Visa / Mastercard</label>
                <label className="payment-method"><input type="radio" /> Thanh toán tại quầy</label>
              </div>
              <div className="alert alert-warning mt-4">Đây là giao diện mô phỏng cho báo cáo giữa kỳ, chưa kết nối cổng thanh toán thật.</div>
            </section>
          </div>
          <div className="col-lg-4"><OrderSummary foodTotal={148000} nextHref="/booking/confirm" nextLabel="Xác nhận thanh toán" /></div>
        </div>
      </div>
    </main>
  );
}
