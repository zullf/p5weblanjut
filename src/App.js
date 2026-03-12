import "./App.css";
import { JadwalGlobal } from "./context/JadwalContext";
import TambahJadwal from "./components/TambahJadwal";
import DaftarJadwal from "./components/DaftarJadwal";
import { useEffect } from "react";

function App() {
  useEffect(() => {
    console.log("Aplikasi Jadwal Pertandingan dimuat (Mounting)");
    return () => console.log("Aplikasi Jadwal Pertandingan ditutup (Unmounting)");
  }, []);
  return (
    <JadwalGlobal>
      <div className="app-container">
        <header className="app-header">
          <h1>Jadwal Pertandingan Sepak Bola</h1>
          <p className="subtitle">
            Contoh implementasi React Lifecycle dengan data dari API sederhana
          </p>
        </header>
        <main className="app-content">
          <section className="card">
            <h2>Tambah Jadwal Manual</h2>
            <p className="section-description">
              Anda bisa menambahkan jadwal pertandingan baru untuk melengkapi data dari API.
            </p>
            <TambahJadwal />
          </section>
          <section className="card">
            <h2>Daftar Jadwal Pertandingan</h2>
            <DaftarJadwal />
          </section>
        </main>
      </div>
    </JadwalGlobal>
  );
}
export default App;
