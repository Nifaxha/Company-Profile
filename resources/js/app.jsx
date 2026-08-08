import React from 'react';
import { createRoot } from 'react-dom/client';

export default function App() {
    return (
        /* Pembungkus Utama: Layar Penuh dengan warna bg-gray-50 yang lembut */
        <div className="flex h-screen bg-gray-50 font-sans text-gray-800">
            
            {/* ================= SIDEBAR ================= */}
            <aside className="w-64 bg-gray-900 text-gray-300 flex flex-col shadow-2xl z-20 hidden md:flex">
                {/* Logo di Sidebar */}
                <div className="h-24 flex items-center px-8 border-b border-gray-800">
                    <span className="text-3xl font-extrabold text-white tracking-wide">
                        Corp<span className="text-blue-500">Inova</span>
                    </span>
                </div>

                {/* Menu Navigasi */}
                <nav className="flex-1 px-4 py-8 space-y-3">
                    <a href="#" className="flex items-center px-4 py-3 bg-blue-600/10 text-blue-500 rounded-xl transition-colors border border-blue-600/20">
                        {/* Icon Beranda */}
                        <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                        <span className="font-semibold">Beranda</span>
                    </a>
                    <a href="#" className="flex items-center px-4 py-3 hover:bg-gray-800 hover:text-white rounded-xl transition-colors">
                        {/* Icon Profil */}
                        <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                        <span className="font-medium">Profil Perusahaan</span>
                    </a>
                    <a href="#" className="flex items-center px-4 py-3 hover:bg-gray-800 hover:text-white rounded-xl transition-colors">
                        {/* Icon Layanan */}
                        <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                        <span className="font-medium">Layanan</span>
                    </a>
                    <a href="#" className="flex items-center px-4 py-3 hover:bg-gray-800 hover:text-white rounded-xl transition-colors">
                        {/* Icon Pengaturan */}
                        <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                        <span className="font-medium">Pengaturan</span>
                    </a>
                </nav>

                <div className="p-6 border-t border-gray-800 text-sm text-gray-500">
                    <p>&copy; 2026 Inovasi Digital</p>
                </div>
            </aside>

            {/* ================= AREA KANAN ================= */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden">
                
                {/* HEADER / BANNER (Warna background sama dengan Main Content) */}
                <header className="bg-gray-50 pt-10 pb-6 px-10 flex justify-between items-end">
                    <div>
                        {/* Logo versi HP yang hanya muncul di layar kecil */}
                        <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4 shadow-lg md:hidden">
                            <span className="text-white font-bold text-2xl">C</span>
                        </div>
                        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Ikhtisar Bisnis</h1>
                        <p className="text-gray-500 text-base mt-2">Pantau dan kelola konten company profile Anda hari ini.</p>
                    </div>
                    
                    {/* Profil Pengguna Kanan Atas */}
                    <div className="hidden md:flex items-center space-x-4 bg-gray-200/50 py-2 px-4 rounded-full border border-gray-200">
                        <div className="flex flex-col text-right">
                            <span className="text-gray-800 font-bold text-sm">Admin Utama</span>
                            <span className="text-gray-500 text-xs">Aktif</span>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center border-2 border-white shadow-sm">
                            <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12a5 5 0 110-10 5 5 0 010 10zm0-2a3 3 0 100-6 3 3 0 000 6zm9 11a1 1 0 01-2 0v-2a3 3 0 00-3-3H8a3 3 0 00-3 3v2a1 1 0 01-2 0v-2a5 5 0 015-5h8a5 5 0 015 5v2z" /></svg>
                        </div>
                    </div>
                </header>

                {/* MAIN CONTENT AREA */}
                {/* overflow-y-auto membuat bagian ini saja yang bisa di-scroll */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 px-10 pb-10">
                    
                    {/* Deretan Kartu Statistik (Tidak pure putih, menggunakan abu-abu yang sedikit lebih gelap dari background agar menonjol elegan) */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-2">
                        <div className="bg-gray-100/70 border border-gray-200/60 rounded-3xl p-8 shadow-sm hover:shadow-md transition duration-300">
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-blue-100 rounded-2xl text-blue-600">
                                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                                </div>
                                <span className="bg-green-100 text-green-700 text-sm font-bold px-3 py-1 rounded-full">+24%</span>
                            </div>
                            <h3 className="text-gray-500 font-medium text-lg">Total Kunjungan</h3>
                            <p className="text-4xl font-extrabold text-gray-900 mt-2">12,543</p>
                        </div>

                        <div className="bg-gray-100/70 border border-gray-200/60 rounded-3xl p-8 shadow-sm hover:shadow-md transition duration-300">
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-indigo-100 rounded-2xl text-indigo-600">
                                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                </div>
                                <span className="bg-indigo-100 text-indigo-700 text-sm font-bold px-3 py-1 rounded-full">Baru</span>
                            </div>
                            <h3 className="text-gray-500 font-medium text-lg">Pesan Kontak</h3>
                            <p className="text-4xl font-extrabold text-gray-900 mt-2">84</p>
                        </div>

                        <div className="bg-gray-100/70 border border-gray-200/60 rounded-3xl p-8 shadow-sm hover:shadow-md transition duration-300">
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-purple-100 rounded-2xl text-purple-600">
                                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                                </div>
                                <span className="bg-purple-100 text-purple-700 text-sm font-bold px-3 py-1 rounded-full">Stabil</span>
                            </div>
                            <h3 className="text-gray-500 font-medium text-lg">Performa Web</h3>
                            <p className="text-4xl font-extrabold text-gray-900 mt-2">99.9%</p>
                        </div>
                    </div>

                    {/* Area Kotak Konten Utama / Tabel / Informasi */}
                    <div className="mt-8 bg-gray-100/50 border border-gray-200/60 rounded-3xl p-8 shadow-sm">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-gray-900">Aktivitas Terbaru</h2>
                            <button className="text-blue-600 font-semibold hover:text-blue-800 transition">Lihat Semua</button>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-center p-4 bg-white/60 rounded-2xl border border-gray-100">
                                <div className="w-3 h-3 bg-green-500 rounded-full mr-4"></div>
                                <p className="text-gray-700 flex-1">Sistem berhasil diperbarui ke versi terbaru.</p>
                                <span className="text-gray-400 text-sm">2 jam yang lalu</span>
                            </div>
                            <div className="flex items-center p-4 bg-white/60 rounded-2xl border border-gray-100">
                                <div className="w-3 h-3 bg-blue-500 rounded-full mr-4"></div>
                                <p className="text-gray-700 flex-1">Anda memodifikasi struktur halaman <strong>Layanan</strong>.</p>
                                <span className="text-gray-400 text-sm">5 jam yang lalu</span>
                            </div>
                            <div className="flex items-center p-4 bg-white/60 rounded-2xl border border-gray-100">
                                <div className="w-3 h-3 bg-indigo-500 rounded-full mr-4"></div>
                                <p className="text-gray-700 flex-1">Website pertama kali diluncurkan.</p>
                                <span className="text-gray-400 text-sm">1 hari yang lalu</span>
                            </div>
                        </div>
                    </div>

                </main>
            </div>
        </div>
    );
}

if (document.getElementById('app')) {
    const root = createRoot(document.getElementById('app'));
    root.render(<App />);
}