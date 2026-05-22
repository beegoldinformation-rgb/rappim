import Link from "next/link";

const movieTabs = [
  { name: "Đang chiếu", href: "/movies" },
  { name: "Sắp chiếu", href: "/movies?tab=sap-chieu" },
  { name: "Phim IMAX", href: "/movies?tab=imax" },
  { name: "⚙ Toàn quốc", href: "/movies?tab=toan-quoc" },
];

const mainMenus = [
  { name: "★ Mua Vé", href: "/booking", className: "ticket-link" },
  { name: "Phim", href: "/movies" },
  { name: "Rạp/Giá Vé", href: "/booking" },
  { name: "Rạp Đặc Biệt", href: "/special-theaters" },
];

export default function Header() {
  return (
    <>
      <header className="site-header shadow-sm bg-white">
        <nav className="container header-nav">
          <Link className="navbar-brand fw-bold text-primary d-flex align-items-center gap-2" href="/">
            <span className="logo-mark">G</span>
            GalaxyCinema
          </Link>

          <ul className="desktop-menu">
            {mainMenus.map((item) => (
              <li key={item.name}>
                <Link className={item.className ? `nav-link ${item.className}` : "nav-link"} href={item.href}>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="desktop-actions">
            <span className="fs-5">🔍</span>
            <Link className="login-pill" href="/login">👤 Đăng Nhập</Link>
            <strong className="text-primary">0 Stars</strong>
          </div>

          <input id="mobileMenuToggle" className="mobile-menu-checkbox" type="checkbox" />
          <label className="mobile-menu-button" htmlFor="mobileMenuToggle" aria-label="Mở menu">
            <span></span>
            <span></span>
            <span></span>
          </label>

          <div className="mobile-dim"></div>
          <aside className="mobile-panel">
            <label className="mobile-close" htmlFor="mobileMenuToggle">×</label>
            <div className="mobile-search">🔍 <span>Tìm kiếm</span></div>
            <Link className="mobile-ticket" href="/booking">★ Mua Vé</Link>

            <div className="mobile-user">
              <span className="mobile-avatar">👤</span>
              <div>
                <strong>nguyễn công danh</strong>
                <p>🎁 0 Stars</p>
              </div>
            </div>

            <div className="mobile-links">
              <Link href="/movies">Phim</Link>
              <Link href="/movies?tab=dang-chieu">Đang chiếu</Link>
              <Link href="/movies?tab=sap-chieu">Sắp chiếu</Link>
              <Link href="/movies?tab=imax">Phim IMAX</Link>
              <Link href="/movies?tab=toan-quoc">Toàn quốc</Link>
              <Link href="/booking">Rạp / Giá Vé</Link>
              <Link href="/special-theaters">Rạp Đặc Biệt</Link>
              <Link href="/login">Đăng nhập / Đăng ký</Link>
            </div>
          </aside>
        </nav>
      </header>

      <div className="quick-movie-tabs">
        <div className="container quick-movie-tabs-inner">
          {movieTabs.map((tab, index) => (
            <Link key={tab.name} href={tab.href} className={index === 0 ? "active" : ""}>
              {tab.name}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
