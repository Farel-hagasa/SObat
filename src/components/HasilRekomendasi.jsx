export default function HasilRekomendasi({ loading, progress }) {
  return (
    <div className="card p-6 mt-6">

      <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
        <span>💊</span> Hasil Rekomendasi
      </h2>

      {loading ? (
        <>
          <p className="opacity-70 mb-2">
            Menyiapkan rekomendasi obat berdasarkan gejala anda...
          </p>

          <div className="w-full h-3 rounded-full bg-[#1a1c22] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-sky-400 to-pink-500 transition-all"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </>
      ) : (
        <p className="opacity-60">
          Belum ada hasil. Isi gejala lalu tekan Cari Rekomendasi.
        </p>
      )}

      <div className="mt-4 opacity-60 text-sm border-t border-white/10 pt-3">
        SObat memberikan rekomendasi obat bebas. Informasi ini tidak menggantikan konsultasi medis.
      </div>

    </div>
  );
}
