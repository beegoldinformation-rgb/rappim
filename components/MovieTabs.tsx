import Link from "next/link";

export default function MovieTabs({ active }: { active: "all" | "now" | "imax" | "nationwide" }) {
  const tabs = [
    { key: "now", label: "Đang chiếu", href: "/movies/now-showing" },
    { key: "all", label: "Sắp chiếu", href: "/movies" },
    { key: "imax", label: "Phim IMAX", href: "/movies/imax" },
    { key: "nationwide", label: "⚙ Toàn quốc", href: "/movies/nationwide" }
  ];
  return (
    <div className="movie-tabs">
      {tabs.map(tab => <Link key={tab.key} className={active === tab.key ? "active" : ""} href={tab.href}>{tab.label}</Link>)}
    </div>
  );
}
