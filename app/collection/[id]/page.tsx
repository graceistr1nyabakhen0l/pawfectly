import Image from "next/image";
import Link from "next/link";
import { arrayCollection } from "../../data/collection";
import { notFound } from "next/navigation";

type PageProps = {
    params: Promise<{ id: string }>;
};

export default async function PetDetailPage({ params }: PageProps) {
    // 1. Mengambil ID dari URL (params)
    const { id } = await params;

    // 2. Mencari data hewan di arrayCollection berdasarkan ID
    const pet = arrayCollection.find((item) => item.id === parseInt(id));

    // 3. Jika ID hewan tidak ditemukan di data, tampilkan halaman 404
    if (!pet) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-[#F9E1E8] py-20 px-6 font-sans">
            <div className="max-w-4xl mx-auto">

                {/* Tombol Kembali ke Galeri */}
                <Link
                    href="/collection"
                    className="inline-flex items-center text-[#9C4A68] font-bold mb-8 hover:translate-x-[-5px] transition-transform"
                >
                    ← Back to Collection
                </Link>

                {/* Kartu Profil Utama yang Bulat (Rounded) */}
                <div className="bg-[#FFF5F7] rounded-[3.5rem] overflow-hidden shadow-2xl border-4 border-white flex flex-col md:flex-row">

                    {/* Bagian Foto Hewan */}
                    <div className="md:w-1/2 relative h-[400px] md:h-auto overflow-hidden bg-white">
                        <Image
                            src={pet.image}
                            alt={pet.name}
                            fill
                            className="object-cover"
                            unoptimized
                        />
                    </div>

                    {/* Bagian Informasi Hewan */}
                    <div className="md:w-1/2 p-10 md:p-14 flex flex-col justify-center">
                        <span className="inline-block px-4 py-1 rounded-full bg-[#FDC6D6] text-[#9C4A68] text-xs font-bold uppercase tracking-[0.2em] mb-4 w-fit">
                            {pet.category}
                        </span>

                        <h1 className="text-4xl font-bold text-[#9C4A68] mb-4">
                            {pet.name}
                        </h1>

                        <p className="text-[#9C4A68]/80 text-lg leading-relaxed mb-8 italic">
                            "{pet.description}"
                        </p>

                        {/* Statistik Lucu agar terasa seperti Game Pet */}
                        <div className="space-y-4 pt-6 border-t border-[#9C4A68]/10">
                            <div className="flex justify-between text-sm font-bold text-[#9C4A68]">
                                <span>Energy Level</span>
                                <span>Happy</span>
                            </div>
                            <div className="h-2 w-full bg-[#F9E1E8] rounded-full overflow-hidden">
                                <div className="h-full bg-[#9C4A68] w-[90%]"></div>
                            </div>
                        </div>

                        {/* Tombol Interaksi */}
                        <button className="mt-10 bg-[#9C4A68] text-[#FAF0F2] py-4 rounded-full font-bold shadow-lg hover:brightness-110 active:scale-95 transition-all">
                            Adopt {pet.name.split(' ')[0]} 💖
                        </button>
                    </div>

                </div>

                {/* Footer Kecil yang estetik */}
                <p className="text-center mt-12 text-[#9C4A68]/30 text-sm italic">
                    Pawfectly Digital Companion • Built for Mallow & Friends
                </p>
            </div>
        </main>
    );
}