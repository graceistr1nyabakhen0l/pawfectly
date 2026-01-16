"use client"; // Wajib ditambahkan di baris paling atas

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Header = () => {
    const pathname = usePathname();

    // Fungsi pembantu untuk mengecek apakah link sedang aktif
    const isActive = (path: string) => pathname === path;

    return (
        <header className="bg-[#9C4A68] text-[#FAF0F2] py-4 sticky top-0 z-50 shadow-md">
            <nav className="container mx-auto flex justify-between items-center px-6">
                <Link href="/" className="text-2xl font-bold hover:opacity-80 transition-opacity">
                    Pawfectly
                </Link>

                <ul className="flex space-x-2">
                    {[
                        { name: "Home Base", href: "/" },
                        { name: "Collection", href: "/collection" },
                        { name: "Growth Log", href: "/growthlog" },
                        { name: "Send Love", href: "/sendlove" },
                    ].map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${isActive(item.href)
                                        ? "bg-[#FAF0F2] text-[#9C4A68] shadow-md" // Gaya saat aktif (Kotak Putih/Cream)
                                        : "hover:bg-[#FAF0F2]/10 text-[#FAF0F2]" // Gaya saat tidak aktif
                                    }`}
                            >
                                {item.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
};

export default Header;