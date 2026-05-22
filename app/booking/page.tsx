"use client";
import { useState } from "react";
import BookingSteps from "../../components/BookingSteps";
import OrderSummary from "../../components/OrderSummary";
import { showtimes } from "../../data/movies";

const rows = ["P", "O", "N", "M", "L", "K", "J", "I", "H", "G", "F", "E", "D", "C", "B", "A"];
const soldSeats = new Set(["P18", "O17", "N5", "M21", "K9", "H4", "G23", "E18", "C10"]);

export default function BookingPage() {
  const [time, setTime] = useState(showtimes[1]);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  const toggleSeat = (seat: string) => {
    if (soldSeats.has(seat)) return;
    setSelectedSeats(prev => prev.includes(seat) ? prev.filter(item => item !== seat) : [...prev, seat]);
  };

  return (
    <main className="bg-light py-4 min-vh-100">
      <BookingSteps active="seat" />
      <div className="container">
        <div className="row g-4 align-items-start">
          <div className="col-lg-8">
            <section className="booking-box">
              <div className="d-flex align-items-center gap-4 flex-wrap">
                <h5 className="mb-0 me-3">Đổi suất chiếu</h5>
                {showtimes.map(item => <button onClick={() => setTime(item)} className={`time-btn ${time === item ? "active" : ""}`} key={item}>{item}</button>)}
              </div>
            </section>
            <section className="booking-box seat-box">
              <div className="seat-map">
                {rows.map(row => (
                  <div className="seat-row" key={row}>
                    <span className="row-label">{row}</span>
                    <div className="seat-list">
                      {Array.from({ length: 24 }, (_, index) => {
                        const number = 24 - index;
                        const seat = `${row}${number}`;
                        const isVip = ["P", "O", "N", "M", "L", "K"].includes(row) && number >= 10 && number <= 18;
                        const selected = selectedSeats.includes(seat);
                        const sold = soldSeats.has(seat);
                        return <button type="button" className={`seat ${isVip ? "vip" : ""} ${selected ? "selected" : ""} ${sold ? "sold" : ""}`} disabled={sold} onClick={() => toggleSeat(seat)} key={seat}>{number}</button>;
                      })}
                    </div>
                    <span className="row-label right">{row}</span>
                  </div>
                ))}
              </div>
              <div className="screen-line">Màn hình</div>
              <div className="seat-legend mt-4">
                <span><i className="legend sold"></i> Ghế đã bán</span>
                <span><i className="legend selected"></i> Ghế đang chọn</span>
                <span><i className="legend vip"></i> Ghế VIP</span>
                <span><i className="legend normal"></i> Ghế đơn</span>
              </div>
            </section>
          </div>
          <div className="col-lg-4"><OrderSummary seats={selectedSeats} nextHref="/booking/food" /></div>
        </div>
      </div>
    </main>
  );
}
