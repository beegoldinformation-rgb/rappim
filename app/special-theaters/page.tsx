const specialCinemas = [
  { name: "Galaxy Aeon Mall Huế", address: "Tầng 4, TTTM AEON Mall Huế, Số 8 Đường Võ Nguyên Giáp, Phường An Cựu, TP.Huế", image: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?q=80&w=900&auto=format&fit=crop" },
  { name: "Galaxy CineX - Hanoi Centre", address: "Tầng 3, tòa Nam, Trung tâm thương mại Hanoi Centre - Số 175 Nguyễn Thái Học, Hà Nội", image: "https://images.unsplash.com/photo-1567602901358-5ba00815eb15?q=80&w=900&auto=format&fit=crop" },
  { name: "Galaxy CineX - Sala", address: "Tầng 3, TTTM Thiso Mall Sala - Số 10 Đường Mai Chí Thọ, Phường An Khánh, TP.HCM", image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=900&auto=format&fit=crop" }
];

const techs = [
  { title: "ONYX X DOLBY ATMOS", image: "https://images.unsplash.com/photo-1543536448-d209d2d13a1c?q=80&w=1200&auto=format&fit=crop" },
  { title: "IMAX WITH LASER", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1200&auto=format&fit=crop" }
];

export default function SpecialTheatersPage() {
  return (
    <main className="container py-5 special-page">
      <h1 className="text-center fw-bold mb-5">RẠP ĐẶC BIỆT</h1>
      <div className="row g-4 justify-content-center">
        {specialCinemas.map(item => (
          <div className="col-md-4" key={item.name}>
            <div className="special-card">
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p>{item.address}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-center fw-bold mt-5 mb-4">TRẢI NGHIỆM CÔNG NGHỆ</h2>
      <div className="row g-4 justify-content-center">
        {techs.map(item => (
          <div className="col-md-6" key={item.title}>
            <div className="tech-card">
              <img src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
