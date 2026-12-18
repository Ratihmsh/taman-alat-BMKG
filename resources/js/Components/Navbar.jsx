import { Link, usePage } from '@inertiajs/react';
import React, { useState } from 'react';

export default function Navbar() {
    const { url: currentUrl, props } = usePage();
    const user = props?.auth?.user;
    const [mobileOpen, setMobileOpen] = useState(false);

    const isCurrent = (path) => {
        if (path === '/') return currentUrl === '/';
        return currentUrl.startsWith(path);
    };

    const navLinks = [
        { label: 'Beranda', href: '/' },
        { label: 'Informasi Alat', href: '/informasi-alat' },
        // { label: 'Simulasi Alat', href: '/detail-kerja-alat' },
        { label: 'Cuaca', href: currentUrl === '/' ? '#cuaca' : '/#cuaca' },
        { label: 'Tentang', href: currentUrl === '/' ? '#tentang' : '/#tentang' },
        { label: 'FAQ', href: currentUrl === '/' ? '#faq' : '/#faq' },
    ];

    return (
        <nav className="bg-white/95 backdrop-blur-md shadow-xs sticky top-0 z-50 w-full border-b border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Sisi Kiri: Logo & Identitas Resmi BMKG */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <img
                            src="/images/logo-bmkg.png"
                            alt="Logo BMKG"
                            className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
                        />
                        <div className="h-7 w-[1px] bg-slate-200 hidden sm:block"></div>
                        <div className="leading-tight">
                            <div className="font-extrabold text-xl text-slate-900 tracking-tight">
                                TamanAlat<span className="text-[#0284c7]">BMKG</span>
                            </div>
                            <div className="text-[9.5px] font-bold text-slate-400 tracking-wider uppercase mt-0.5">
                                STASIUN METEOROLOGI JUANDA
                            </div>
                        </div>
                    </Link>

                    {/* Sisi Tengah: Menu Navigasi Desktop */}
                    <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
                        {navLinks.map((item, idx) => {
                            const active = isCurrent(item.href);
                            const isAnchor = item.href.startsWith('#') || item.href.includes('#');

                            if (isAnchor) {
                                return (
                                    <a
                                        key={idx}
                                        href={item.href}
                                        className="text-slate-600 hover:text-[#0284c7] hover:bg-blue-50/60 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                                    >
                                        {item.label}
                                    </a>
                                );
                            }

                            return (
                                <Link
                                    key={idx}
                                    href={item.href}
                                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                                        active
                                            ? 'text-[#0284c7] bg-blue-50 font-semibold'
                                            : 'text-slate-600 hover:text-[#0284c7] hover:bg-blue-50/60'
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Sisi Kanan: Action Buttons (Desktop) */}
                    <div className="hidden md:flex items-center gap-3">
                        {user ? (
                            <Link
                                href="/admin"
                                className="border border-blue-200 bg-blue-50/50 text-blue-700 hover:bg-blue-100 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors flex items-center gap-1.5"
                            >
                                <span>⚙️</span>
                                <span>Panel Admin</span>
                            </Link>
                        ) : (
                            <Link
                                href="/login"
                                className="border border-slate-200 text-slate-700 hover:text-[#0284c7] hover:border-blue-300 hover:bg-blue-50/50 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors"
                            >
                                Admin
                            </Link>
                        )}

                        <Link
                            href="/virtual-tour"
                            className="bg-[#0284c7] hover:bg-[#0369a1] text-white px-4 py-2 rounded-full font-semibold shadow-xs hover:shadow-md transition-all hover:scale-102 text-xs sm:text-sm flex items-center gap-1.5"
                        >
                            <span>🌐</span>
                            <span>Virtual Tour 360°</span>
                        </Link>
                    </div>

                    {/* Tombol Hamburger Mobile */}
                    <div className="flex md:hidden items-center gap-2">
                        <Link
                            href="/virtual-tour"
                            className="bg-[#0284c7] text-white p-2 rounded-full text-xs shadow-xs"
                            title="Virtual Tour 360°"
                        >
                            <span>🌐</span>
                        </Link>
                        <button
                            type="button"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="text-slate-600 hover:text-slate-900 p-2 rounded-lg hover:bg-slate-100 transition-colors"
                            aria-label="Toggle navigation menu"
                        >
                            {mobileOpen ? (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Dropdown Menu Drawer */}
            {mobileOpen && (
                <div className="md:hidden border-t border-slate-100 bg-white/98 backdrop-blur-md px-4 pt-3 pb-5 space-y-2 shadow-lg animate-in slide-in-from-top duration-200">
                    <div className="space-y-1">
                        {navLinks.map((item, idx) => {
                            const isAnchor = item.href.startsWith('#') || item.href.includes('#');
                            const active = isCurrent(item.href);

                            if (isAnchor) {
                                return (
                                    <a
                                        key={idx}
                                        href={item.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-[#0284c7] transition-colors"
                                    >
                                        {item.label}
                                    </a>
                                );
                            }

                            return (
                                <Link
                                    key={idx}
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                                        active
                                            ? 'text-[#0284c7] bg-blue-50 font-semibold'
                                            : 'text-slate-700 hover:bg-blue-50 hover:text-[#0284c7]'
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
                        <Link
                            href="/virtual-tour"
                            onClick={() => setMobileOpen(false)}
                            className="w-full text-center bg-[#0284c7] hover:bg-[#0369a1] text-white py-2.5 rounded-xl font-semibold shadow-xs text-sm flex items-center justify-center gap-2"
                        >
                            <span>🌐</span>
                            <span>Mulai Virtual Tour 360°</span>
                        </Link>

                        {user ? (
                            <Link
                                href="/admin"
                                onClick={() => setMobileOpen(false)}
                                className="w-full text-center border border-blue-200 bg-blue-50 text-blue-700 py-2 rounded-xl text-xs font-semibold"
                            >
                                Masuk Panel Admin
                            </Link>
                        ) : (
                            <Link
                                href="/login"
                                onClick={() => setMobileOpen(false)}
                                className="w-full text-center border border-slate-200 text-slate-700 py-2 rounded-xl text-xs font-semibold hover:bg-slate-50"
                            >
                                Akses Masuk Admin
                            </Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
