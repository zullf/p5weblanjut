import { createContext, useState, useEffect, useContext } from "react";
import { pertandinganResmi } from "../data";

const JadwalContext = createContext();
export const JadwalGlobal = ({ children }) => {
  const [jadwal, setJadwal] = useState([]);

  // Lifecycle: Mounting – ambil data awal dari API sederhana
  useEffect(() => {
    console.log("JadwalContext dimount, mengambil jadwal pertandingan dari API...");

    const fetchJadwal = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/todos?_limit=5"
        );
        const data = await response.json();
        const now = Date.now();
        const jadwalAwal = data.map((item, index) => {
          const pair =
            pertandinganResmi[index % pertandinganResmi.length];
          const kickOff = new Date(
            now + index * 60 * 60 * 1000
          ).toLocaleString("id-ID", {
            weekday: "short",
            hour: "2-digit",
            minute: "2-digit",
          });

          const homeTeam = pair.homeTeam;
          const awayTeam = pair.awayTeam;

          return {
            id: item.id,
            tugas: `${homeTeam} vs ${awayTeam} (${kickOff})`,
            homeTeam,
            awayTeam,
            waktu: kickOff,
          };
        });
        setJadwal(jadwalAwal);
        console.log("Data jadwal dari API berhasil dimuat:", jadwalAwal);
      } catch (error) {
        console.error("Gagal mengambil data jadwal dari API:", error);
      }
    };

    fetchJadwal();

    // Lifecycle: Unmounting – hanya log ketika context dilepas
    return () => {
      console.log("JadwalContext di-unmount");
    };
  }, []);

  // Lifecycle: Updating – setiap kali daftar jadwal berubah
  useEffect(() => {
    console.log("Jadwal diperbarui (updating):", jadwal);
  }, [jadwal]);

  const tambahJadwal = (tugas) => {
    if (!tugas || typeof tugas !== "string") return;
    console.log("Menambahkan tugas:", tugas); // Debugging
    setJadwal([...jadwal, { id: Date.now(), tugas: tugas.trim() }]);
  };
  const hapusJadwal = (id) => {
    setJadwal(jadwal.filter((jdwl) => jdwl.id !== id));
  };
  return (
    <JadwalContext.Provider value={{ jadwal, tambahJadwal, hapusJadwal }}>
      {children}
    </JadwalContext.Provider>
  );
};
export const useJadwal = () => useContext(JadwalContext);
