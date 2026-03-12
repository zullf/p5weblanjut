import { useJadwal } from "../context/JadwalContext";
import KomponenJadwal from "./KomponenJadwal";
import { useEffect } from "react";

const DaftarJadwal = () => {
  const { jadwal } = useJadwal();
  // Lifecycle: Logging daftar tugas setiap kali daftar jadwal berubah
  useEffect(() => {
    console.log("Daftar jadwal pertandingan diperbarui:", jadwal);
  }, [jadwal]);
  return (
    <ul className="match-list">
      {jadwal.map((jdwl) => (
        <KomponenJadwal key={jdwl.id} jdwl={jdwl} />
      ))}
    </ul>
  );
};
export default DaftarJadwal;
