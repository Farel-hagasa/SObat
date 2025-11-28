import Hero from "./components/Hero";
import Header from "./components/Header";
import ProfileUser from "./components/ProfileUser";
import InputGejala from "./components/InputGejala";
import RiwayatPencarian from "./components/RiwayatPencarian";
import HasilRekomendasi from "./components/HasilRekomendasi";

import { useState } from "react";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const startLoading = () => {
    setLoading(true);
    setProgress(0);

    let interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          return 100;
        }
        return p + 1.5;
      });
    }, 30);

    setTimeout(() => {
      clearInterval(interval);
      setLoading(false);
      setProgress(100);
    }, 2500);
  };

  return (
    <div className="min-h-screen px-6 pb-10 bg-[#0A0F1C] text-white">
      <Header />
      <Hero />

      {/* GRID */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <ProfileUser />
        <InputGejala startLoading={startLoading} />
        <RiwayatPencarian />
      </div>

      <div className="mt-6">
        <HasilRekomendasi loading={loading} progress={progress} />
      </div>
    </div>
  );
}
