export default function InputGejala({ startLoading }) {
  return (
    <div className="bg-[#111827]/60 backdrop-blur-xl border border-white/10 
    rounded-2xl p-6 shadow-xl">

      <div className="flex justify-between items-center mb-3">
        <h2 className="text-xl font-bold">📄 Input Gejala</h2>

        <button
          onClick={startLoading}
          className="px-5 py-2 bg-white text-black rounded-xl font-semibold ">
          Cari Rekomendasi
        </button>
      </div>

      <textarea
        className="input-dark h-32 resize-none"
        placeholder="Contoh: demam 2 hari, batuk berdahak, nyeri tenggorokan"
      ></textarea>

      <p className="text-sm mt-3 opacity-70">Kata kunci yang bisa dicoba:</p>

      <div className="flex flex-wrap gap-2 mt-2 text-sm">
        {["demam", "flu", "sakit kepala", "batuk berdahak", "alergi", "maag"].map((x) => (
          <span key={x} className="px-3 py-1 rounded-full bg-white/10 border border-white/20">
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}
