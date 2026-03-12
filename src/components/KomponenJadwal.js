import { useJadwal } from "../context/JadwalContext";
import { useEffect } from "react";

const KomponenJadwal = ({ jdwl }) => {
  const { hapusJadwal } = useJadwal();

  useEffect(() => {
    console.log(`Pertandingan ditambahkan: ${jdwl.tugas}`);
    return () => console.log(`Pertandingan dihapus: ${jdwl.tugas}`);
  }, [jdwl.tugas]);

  if (!jdwl) return null;

  const { homeTeam, awayTeam, waktu, tugas } = jdwl;

  return (
    <li className="match-item">
      <div className="match-info">
        <div className="match-teams">
          {homeTeam && awayTeam ? (
            <>
              <span className="team home-team">{homeTeam}</span>
              <span className="vs">vs</span>
              <span className="team away-team">{awayTeam}</span>
            </>
          ) : (
            <span>{tugas}</span>
          )}
        </div>
        {waktu && <div className="match-time">{waktu}</div>}
      </div>
      <button className="btn btn-delete" onClick={() => hapusJadwal(jdwl.id)}>
        Hapus
      </button>
    </li>
  );
};

export default KomponenJadwal;