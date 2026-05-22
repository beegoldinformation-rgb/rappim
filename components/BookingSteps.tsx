import Link from "next/link";

export default function BookingSteps({ active }: { active: "seat" | "food" | "payment" | "confirm" }) {
  const steps = [
    { key: "seat", label: "Chọn ghế", href: "/booking" },
    { key: "food", label: "Chọn thức ăn", href: "/booking/food" },
    { key: "payment", label: "Thanh toán", href: "/booking/payment" },
    { key: "confirm", label: "Xác nhận", href: "/booking/confirm" }
  ];
  return (
    <div className="booking-progress py-3 mb-5">
      {steps.map(step => <Link key={step.key} href={step.href} className={active === step.key ? "active" : ""}>{step.label}</Link>)}
    </div>
  );
}
