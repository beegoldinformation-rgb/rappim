import BookingSteps from "../../../components/BookingSteps";
import OrderSummary from "../../../components/OrderSummary";
import { foods } from "../../../data/movies";

export default function FoodPage() {
  const foodTotal = foods[0].price + foods[2].price;
  return (
    <main className="bg-light py-4 min-vh-100">
      <BookingSteps active="food" />
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-8">
            <section className="booking-box">
              <h2 className="fw-bold mb-4">Chọn thức ăn</h2>
              <div className="row g-3">
                {foods.map(food => (
                  <div className="col-md-4" key={food.id}>
                    <div className="food-card h-100">
                      <div className="food-icon">{food.icon}</div>
                      <h5>{food.name}</h5>
                      <p className="text-muted">{food.desc}</p>
                      <div className="d-flex justify-content-between align-items-center">
                        <strong className="text-warning">{food.price.toLocaleString("vi-VN")} đ</strong>
                        <button className="btn btn-outline-orange">Thêm</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
          <div className="col-lg-4"><OrderSummary foodTotal={foodTotal} nextHref="/booking/payment" /></div>
        </div>
      </div>
    </main>
  );
}
