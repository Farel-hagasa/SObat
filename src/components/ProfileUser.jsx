export default function ProfileUser() {
  const allergiList = [
    "Tidak ada alergi",      
    "Aspirin",
    "Ibuprofen",
    "Paracetamol",
    "Antibiotik (Penisilin)",
    "Obat flu & batuk",
    "Pseudoephedrine",
    "Codeine",
    "Alergi makanan (seafood)",
    "Alergi debu",
    "Alergi serbuk sari"
  ];

  return (
    <div className="bg-[#111827]/60 backdrop-blur-xl border border-white/10 
    rounded-2xl p-6 shadow-xl">

      <h2 className="text-xl font-bold mb-4">👩‍⚕️🧑‍⚕️ Profil Pengguna</h2>

      {/* Nama */}
      <div>
        <label className="block mb-1 opacity-80">Nama</label>
        <input
          type="text"
          placeholder="Masukkan nama anda"
          className="w-full p-3 rounded-lg bg-[#0f1623] border border-white/10 focus:border-blue-400 outline-none"
        />
      </div>

      {/* Umur & Tinggi */}
      <div className="grid grid-cols-2 gap-3 mt-4">
        <div>
          <label className="block mb-1 opacity-80">Umur (tahun)</label>
          <input
            type="number"
            placeholder="Contoh: 20"
            min="0"
            className="w-full p-3 rounded-lg bg-[#0f1623] border border-white/10 focus:border-blue-400 outline-none"
          />
        </div>

        <div>
          <label className="block mb-1 opacity-80">Tinggi (cm)</label>
          <input
            type="number"
            placeholder="165"
            min="0"
            className="w-full p-3 rounded-lg bg-[#0f1623] border border-white/10 focus:border-blue-400 outline-none"
          />
        </div>
      </div>

      {/* Berat */}
      <div className="mt-4">
        <label className="block mb-1 opacity-80">Berat (kg)</label>
        <input
          type="number"
          placeholder="Contoh: 55"
          min="0"
          className="w-full p-3 rounded-lg bg-[#0f1623] border border-white/10 focus:border-blue-400 outline-none"
        />
      </div>

      {/* Alergi */}
      <div className="mt-4">
        <label className="block mb-1 opacity-80">Alergi obat/kandungan</label>

        <select
          className="w-full p-3 rounded-lg bg-[#0f1623] border border-white/10 
          text-white focus:border-blue-400 outline-none 
          appearance-none"
        >
          {allergiList.map((item, index) => (
            <option 
              key={index} 
              value={item}
              className="bg-[#0f1623] text-white"
            >
              {item}
            </option>
          ))}
        </select>
      </div>

      {/* Alergi lain */}
      <div className="mt-4">
        <label className="block mb-1 opacity-80">Alergi lainnya (opsional)</label>
        <input
          type="text"
          placeholder="Tulis jika ada"
          className="w-full p-3 rounded-lg bg-[#0f1623] border border-white/10 focus:border-blue-400 outline-none"
        />
      </div>
    </div>
  );
}
