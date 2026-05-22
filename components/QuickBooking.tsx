import Link from "next/link";

export default function QuickBooking() {
  return (
    <div className="quick-booking container shadow">
      <select><option>① Chọn Phim</option></select>
      <select><option>② Chọn Rạp</option></select>
      <select><option>③ Chọn Ngày</option></select>
      <select><option>④ Chọn Suất</option></select>
      <Link href="/booking" className="quick-btn">Mua vé nhanh</Link>
    </div>
  );
}
