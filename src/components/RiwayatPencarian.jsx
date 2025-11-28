export default function RiwayatPencarian({ history = [] }) {
  return (
    <div className="bg-[#111827]/60 backdrop-blur-xl border border-white/10 
    rounded-2xl p-6 shadow-xl">

      <h2 className="text-xl font-bold mb-3">📜 Riwayat Pencarian</h2>

      {history.length === 0 ? (
        <p className="opacity-70 text-sm">Belum ada riwayat</p>
      ) : (
        <ul className="space-y-2">
          {history.map((item, index) => (
            <li
              key={index}
              className="p-3 rounded-lg bg-white/5 border border-white/10 text-sm"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
