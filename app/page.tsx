"use client"; // Wajib ada agar tombol bisa diklik dan angka bisa berubah

import { useState } from "react";
import Image from "next/image";

export default function Home() {
  // 1. Kita siapkan "Ingatan" untuk Hunger Level (dimulai dari 85%)
  const [hunger, setHunger] = useState(85);

  // 2. Fungsi saat tombol snack diklik (Nambah kenyang)
  const giveSnack = () => {
    if (hunger < 100) {
      setHunger(hunger + 5);
    }
  };

  // 3. Fungsi saat tombol play diklik (Nambah lapar karena capek main)
  const playBall = () => {
    if (hunger > 10) {
      setHunger(hunger - 10);
    }
  };

  // 4. Menentukan teks status berdasarkan angka lapar
  const getStatusText = () => {
    if (hunger >= 80) return "Happy & Full";
    if (hunger >= 40) return "A bit hungry...";
    return "Feed me please! 😿";
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F9E1E8] font-sans py-10">

      {/* Container utama */}
      <main className="flex min-h-[80vh] w-full max-w-3xl flex-col items-center justify-between py-16 px-16 bg-[#FFF5F7] shadow-2xl rounded-[3rem] sm:items-start transition-all">

        {/* Karakter Hewan */}
        <div className="flex h-32 w-32 items-center justify-center rounded-full bg-white border-4 border-[#FDC6D6] shadow-inner animate-bounce">
          <span className="text-6xl">{hunger > 20 ? "🐱" : "😿"}</span>
        </div>

        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-4xl font-bold leading-tight tracking-tight text-[#9C4A68]">
            Welcome to Mallow's Home Base!
          </h1>
          <p className="max-w-md text-lg leading-8 text-[#9C4A68]/70">
            Mallow is your digital companion. He loves snacks, long naps, and
            spending time with you in this cozy little nook.
          </p>
        </div>

        {/* Status bar (Bisa bergerak!) */}
        <div className="w-full space-y-3 bg-white/50 p-6 rounded-3xl border border-[#FDC6D6]">
          <div className="flex justify-between text-sm font-bold text-[#9C4A68]">
            <span>Hunger Level</span>
            <span className="transition-all">{getStatusText()}</span>
          </div>
          <div className="h-4 w-full bg-[#F9E1E8] rounded-full overflow-hidden border border-[#FDC6D6]">
            {/* Lebar bar ini sekarang mengikuti variabel 'hunger' */}
            <div
              className="h-full bg-[#9C4A68] transition-all duration-500 ease-out"
              style={{ width: `${hunger}%` }}
            ></div>
          </div>
        </div>

        {/* Tombol Interaksi */}
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row w-full sm:w-auto">
          <button
            onClick={giveSnack}
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#9C4A68] px-8 text-[#FAF0F2] transition-all hover:scale-105 active:scale-95 shadow-lg"
          >
            Give Snack 🍬
          </button>

          <button
            onClick={playBall}
            className="flex h-12 items-center justify-center rounded-full border-2 border-solid border-[#9C4A68] px-8 text-[#9C4A68] transition-all hover:bg-[#F9E1E8] hover:scale-105 active:scale-95 shadow-sm"
          >
            Play Ball 🧸
          </button>
        </div>

      </main>
    </div>
  );
};