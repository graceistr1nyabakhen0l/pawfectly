"use client";

import { useState } from "react";
import Link from "next/link";

export default function SendLovePage() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        // Di sini nanti kamu bisa tambahkan logika pengiriman pesan sesungguhnya
    };

    return (
        <main className="min-h-screen bg-[#F9E1E8] py-20 px-6 font-sans">
            <div className="max-w-2xl mx-auto">

                {/* Header Section */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-[#9C4A68] mb-4">💌 Send Love</h1>
                    <p className="text-[#9C4A68]/70 italic">
                        Send a sweet message or a virtual treat to Mallow & Friends!
                    </p>
                </div>

                {!submitted ? (
                    /* Formulir Surat Cinta */
                    <form
                        onSubmit={handleSubmit}
                        className="bg-[#FFF5F7] rounded-[3rem] p-10 shadow-2xl border-4 border-white relative overflow-hidden"
                    >
                        {/* Aksen Hiasan Pojok */}
                        <div className="absolute top-0 right-0 w-20 h-20 bg-[#FDC6D6] rounded-bl-[3rem] flex items-center justify-center text-white text-2xl">
                            🐾
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-[#9C4A68] font-bold mb-2 ml-2">Your Name</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Who is sending the love?"
                                    className="w-full px-6 py-4 rounded-full border-2 border-[#FDC6D6] bg-white text-[#9C4A68] focus:outline-none focus:border-[#9C4A68] transition-colors"
                                />
                            </div>

                            <div>
                                <label className="block text-[#9C4A68] font-bold mb-2 ml-2">Favorite Pet</label>
                                <select className="w-full px-6 py-4 rounded-full border-2 border-[#FDC6D6] bg-white text-[#9C4A68] focus:outline-none focus:border-[#9C4A68] appearance-none cursor-pointer">
                                    <option>Mallow</option>
                                    <option>Cookie</option>
                                    <option>All of them!</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-[#9C4A68] font-bold mb-2 ml-2">Your Message</label>
                                <textarea
                                    required
                                    rows={4}
                                    placeholder="Write something sweet here..."
                                    className="w-full px-6 py-4 rounded-[2rem] border-2 border-[#FDC6D6] bg-white text-[#9C4A68] focus:outline-none focus:border-[#9C4A68] transition-colors resize-none"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-[#9C4A68] text-white py-5 rounded-full font-bold text-lg shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
                            >
                                Send Letter 💖
                            </button>
                        </div>
                    </form>
                ) : (
                    /* Pesan Sukses */
                    <div className="bg-[#FFF5F7] rounded-[3rem] p-12 shadow-2xl border-4 border-white text-center animate-bounce-short">
                        <div className="text-6xl mb-6">🎉</div>
                        <h2 className="text-3xl font-bold text-[#9C4A68] mb-4">Message Sent!</h2>
                        <p className="text-[#9C4A68]/70 mb-8">
                            Thank you for your love! Mallow just wiggled his tail in joy.
                        </p>
                        <button
                            onClick={() => setSubmitted(false)}
                            className="text-[#9C4A68] font-bold underline"
                        >
                            Send another one?
                        </button>
                    </div>
                )}

                {/* Kembali ke Home */}
                <div className="mt-12 text-center">
                    <Link href="/" className="text-[#9C4A68]/50 hover:text-[#9C4A68] transition-colors">
                        ← Back to Home Base
                    </Link>
                </div>
            </div>
        </main>
    );
}