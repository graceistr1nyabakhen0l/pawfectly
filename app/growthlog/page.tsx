import Link from 'next/link';
import Image from 'next/image';
// Menggunakan nama variabel arrayBlog yang ada di data/blog.ts kamu
import { arrayBlog } from '../data/growthlog';

export default function BlogPage() {
    return (
        <main className="min-h-screen bg-[#F9E1E8] py-20 px-6 font-sans">
            <div className="max-w-5xl mx-auto">

                {/* Header Section */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-[#9C4A68] mb-4">🐾 Growth Log</h1>
                    <div className="h-1 w-20 bg-[#9C4A68] mx-auto rounded-full opacity-30 mb-4"></div>
                    <p className="text-[#9C4A68]/70 italic text-lg font-serif">
                        "Daily tiny adventures of Mallow and friends"
                    </p>
                </div>

                {/* Grid Cerita */}
                <div className="grid gap-8">
                    {arrayBlog.map((post) => (
                        <div
                            key={post.id}
                            className="bg-[#FFF5F7] rounded-[2.5rem] overflow-hidden shadow-lg border-2 border-white flex flex-col md:flex-row hover:shadow-2xl transition-all group"
                        >
                            {/* Thumbnail Foto */}
                            <div className="md:w-1/3 relative h-64 md:h-auto overflow-hidden bg-white">
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    unoptimized
                                />
                            </div>

                            {/* Konten Tulisan */}
                            <div className="md:w-2/3 p-8 flex flex-col justify-center">
                                <div className="flex items-center text-[10px] font-bold text-[#9C4A68]/50 uppercase tracking-[0.2em] mb-3">
                                    <span>{post.date}</span>
                                    <span className="mx-2">•</span>
                                    <span>by {post.author}</span>
                                </div>

                                <Link href={`/growthlog/${post.slug}`}>
                                    <h2 className="text-2xl font-bold text-[#9C4A68] mb-4 hover:text-[#FDC6D6] transition-colors cursor-pointer">
                                        {post.title}
                                    </h2>
                                </Link>

                                <p className="text-[#9C4A68]/70 leading-relaxed mb-6 italic line-clamp-2 text-sm">
                                    "{post.excerpt}"
                                </p>

                                <Link
                                    href={`/growthlog/${post.slug}`}
                                    className="text-[#9C4A68] font-bold text-sm flex items-center gap-2 group-hover:gap-4 transition-all"
                                >
                                    Read Full Story <span className="text-lg">→</span>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Footer Section */}
                <footer className="mt-20 text-center text-[#9C4A68]/30 text-sm italic">
                    Written with love by Grace ✨
                </footer>
            </div>
        </main>
    );
}