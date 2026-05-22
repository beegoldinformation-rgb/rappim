export type Movie = {
  id: number;
  title: string;
  age: string;
  rating: number;
  date: string;
  genre: string;
  format: "2D" | "IMAX" | "4DX";
  region: string;
  status: "now" | "soon";
  poster: string;
};

export const movies: Movie[] = [
  { id: 1, title: "Làng Trùng Tang", age: "T18", rating: 9.5, date: "22.05.2026", genre: "Kinh dị", format: "2D", region: "Toàn quốc", status: "now", poster: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=600&auto=format&fit=crop" },
  { id: 2, title: "Bài Trùng Phá Án", age: "T16", rating: 9.7, date: "25.05.2026", genre: "Hành động", format: "2D", region: "TP.HCM", status: "now", poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=600&auto=format&fit=crop" },
  { id: 3, title: "Star Wars: Mandalorian Và Grogu", age: "T13", rating: 7.2, date: "22.05.2026", genre: "Phiêu lưu", format: "IMAX", region: "Toàn quốc", status: "now", poster: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?q=80&w=600&auto=format&fit=crop" },
  { id: 4, title: "Kumanthong - Ác Quỷ Dẫn Đường", age: "T18", rating: 9.5, date: "29.05.2026", genre: "Kinh dị", format: "2D", region: "Hà Nội", status: "soon", poster: "https://images.unsplash.com/photo-1505635552518-3448ff116af3?q=80&w=600&auto=format&fit=crop" },
  { id: 5, title: "Bóng Đêm Sân Khấu", age: "T16", rating: 8.8, date: "01.06.2026", genre: "Tâm lý", format: "IMAX", region: "Toàn quốc", status: "now", poster: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=600&auto=format&fit=crop" },
  { id: 6, title: "Khách", age: "T18", rating: 9.2, date: "29.05.2026", genre: "Kinh dị", format: "4DX", region: "Đà Nẵng", status: "soon", poster: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=600&auto=format&fit=crop" }
];

export const cities = ["TP Hồ Chí Minh", "Hà Nội", "Đà Nẵng", "An Giang", "Bà Rịa - Vũng Tàu", "Bến Tre", "Cà Mau", "Đắk Lắk", "Hải Phòng", "Khánh Hòa"];
export const cinemas = ["Galaxy Nguyễn Du", "Galaxy Tân Bình", "Galaxy Kinh Dương Vương", "Galaxy Mipec Long Biên"];
export const showtimes = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"];

export const foods = [
  { id: 1, name: "Combo Bắp Nước Couple", desc: "1 bắp lớn + 2 nước ngọt", price: 89000, icon: "🍿" },
  { id: 2, name: "Combo Family", desc: "2 bắp lớn + 4 nước ngọt", price: 169000, icon: "🥤" },
  { id: 3, name: "Snack Nachos", desc: "Nachos phô mai vị cay nhẹ", price: 59000, icon: "🧀" }
];
