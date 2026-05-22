import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import Header from "../components/Header";

export const metadata = {
  title: "Galaxy Cinema Midterm",
  description: "Website đặt vé xem phim bằng Next.js và TypeScript"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <Header />
        {children}
        <footer className="footer mt-5 py-5">
          <div className="container footer-grid">
            <div>
              <h5>GIỚI THIỆU</h5>
              <p>Về Chúng Tôi</p>
              <p>Thoả Thuận Sử Dụng</p>
              <p>Quy Chế Hoạt Động</p>
              <p>Chính Sách Bảo Mật</p>
            </div>
            <div>
              <h5>GÓC ĐIỆN ẢNH</h5>
              <p>Thể Loại Phim</p>
              <p>Bình Luận Phim</p>
              <p>Blog Điện Ảnh</p>
              <p>Phim Hay Tháng</p>
              <p>Phim IMAX</p>
            </div>
            <div>
              <h5>HỖ TRỢ</h5>
              <p>Góp Ý</p>
              <p>Sale & Services</p>
              <p>Rạp / Giá Vé</p>
              <p>Tuyển Dụng</p>
              <p>FAQ</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
