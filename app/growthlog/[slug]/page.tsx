import { arrayBlog } from '../../data/growthlog';
import Link from 'next/link';
import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import { notFound } from 'next/navigation';

interface Params {
    slug: string;
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
    const { slug } = await params;

    // Mencari cerita hewan berdasarkan slug-nya
    const post = arrayBlog.find(post => post.slug === slug);

    // Jika cerita tidak ada, tampilkan halaman 404 ala Pawfectly
    if (!post) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-[#F9E1E8] py-20 px-6 font-sans">
            <div className="max-w-3xl mx-auto">

                {/* Tombol Kembali ke Daftar Cerita */}
                <Link
                    href="/growthlog"
                    className="inline-flex items-center text-[#9C4A68] font-bold mb-8 hover:translate-x-[-5px] transition-transform"
                >
                    ← Back to Growth Log
                </Link>

                {/* Kontainer Utama Cerita */}
                <article className="bg-[#FFF5F7] rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white p-8 md:p-12">

                    {/* Header Cerita */}
                    <div className="text-center mb-10">
                        <div className="flex justify-center items-center text-[10px] font-bold text-[#9C4A68]/50 uppercase tracking-[0.3em] mb-4">
                            <span>{post.date}</span>
                            <span className="mx-3">•</span>
                            <span>Written by {post.author}</span>
                        </div>
                        <h1 className="text-4xl font-bold text-[#9C4A68] leading-tight">
                            {post.title}
                        </h1>
                        <div className="h-1.5 w-16 bg-[#FDC6D6] mx-auto rounded-full mt-6"></div>
                    </div>

                    {/* Foto Kenangan di Cerita */}
                    <div className="relative w-full h-[300px] md:h-[400px] mb-12 rounded-[2.5rem] overflow-hidden shadow-inner border-2 border-[#FDC6D6]/20">
                        <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            className="object-cover"
                            unoptimized
                        />
                    </div>

                    {/* Isi Cerita (Mendukung Format Markdown) */}
                    <div className="prose prose-pink max-w-none">
                        <div className="text-[#9C4A68]/80 text-lg leading-relaxed italic first-letter:text-5xl first-letter:font-bold first-letter:text-[#9C4A68] first-letter:mr-3 first-letter:float-left">
                            <ReactMarkdown>{post.content}</ReactMarkdown>
                        </div>
                    </div>

                    {/* Footer Cerita */}
                    <div className="mt-16 pt-8 border-t border-[#FDC6D6] text-center">
                        <p className="text-[#9C4A68]/40 text-sm italic">
                            "Every paw-step is a memory worth keeping." 🐾
                        </p>
                    </div>
                </article>
            </div>
        </main>
    );
}