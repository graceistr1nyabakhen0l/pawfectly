"use client";

import Image from "next/image";
import Link from "next/link";

// Kita sesuaikan tipe datanya agar pas dengan data collection baru
type Pet = {
    id: number;
    name: string;
    description: string;
    image: string;
    category: string;
};

type Props = {
    portofolios: Pet[];
    activeCategory: string | null;
};

export default function ShowPortofolio({ portofolios, activeCategory }: Props) {
    // List kategori untuk filter (Bisa kamu tambah sesuai isi data/collection.ts)
    const categories = ["cat", "dog", "bunny", "bird"];

    return (
        <main className="min-h-screen bg-[#F9E1E8] py-16 px-4">
            <div className="mx-auto max-w-7xl">
                {/* Judul Halaman */}
                <h2 className="text-4xl font-bold text-center text-[#9C4A68] mb-10">
                    Mallow's Friends
                </h2>

                {/* Category Filter - Sekarang tampil lebih estetik */}
                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    <Link
                        href="/collection"
                        className={`px-6 py-2 rounded-full transition-all ${!activeCategory
                                ? "bg-[#9C4A68] text-white shadow-md"
                                : "bg-white text-[#9C4A68] hover:bg-[#FDC6D6]"
                            }`}
                    >
                        All Friends
                    </Link>
                    {categories.map((cat) => (
                        <Link
                            key={cat}
                            href={`/collection?category=${cat}`}
                            className={`px-6 py-2 rounded-full capitalize transition-all ${activeCategory === cat
                                    ? "bg-[#9C4A68] text-white shadow-md"
                                    : "bg-white text-[#9C4A68] hover:bg-[#FDC6D6]"
                                }`}
                        >
                            {cat}s
                        </Link>
                    ))}
                </div>

                {/* Grid Teman Hewan */}
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {portofolios.map((pet) => (
                        <div key={pet.id} className="group relative bg-[#FFF5F7] rounded-[2.5rem] p-5 shadow-lg hover:shadow-2xl transition-all duration-300">
                            <Link href={`/collection/${pet.id}`}>
                                {/* Foto dengan bingkai bulat */}
                                <div className="aspect-square w-full overflow-hidden rounded-[2rem] bg-white border-4 border-white shadow-inner">
                                    <Image
                                        alt={pet.name}
                                        src={pet.image}
                                        width={400}
                                        height={400}
                                        unoptimized
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                </div>

                                <div className="mt-6 text-center">
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#9C4A68]/50">
                                        {pet.category}
                                    </span>
                                    <h3 className="text-xl font-bold text-[#9C4A68] mt-1">
                                        {pet.name}
                                    </h3>
                                    <p className="mt-2 text-sm text-[#9C4A68]/70 italic line-clamp-2 px-2">
                                        "{pet.description}"
                                    </p>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}