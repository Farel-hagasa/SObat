export default function Hero() {
  return (
    <div className="relative bg-gradient-to-r from-[#1a2b4c] via-[#263b63] to-[#1a2b4c] 
    p-8 rounded-3xl shadow-xl border border-white/10 mb-6">

      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-400 to-rose-500 
        flex items-center justify-center text-3xl">
          💊
        </div>

        <div>
          <h1 className="text-4xl font-extrabold">SObat</h1>
          <p className="opacity-80">Asisten rekomendasi obat bebas berdasarkan gejala.</p>
        </div>
      </div>

      <div className="flex gap-6 mt-4 text-sm opacity-80">
     
      </div>
    </div>
  );
}
