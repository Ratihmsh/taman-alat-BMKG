import React, { useState } from 'react';
import InputError from '@/Components/InputError';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        username: '',
        password: '',
    });

    const [showPassword, setShowPassword] = useState(false);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <>
            <Head title="Masuk Portal Admin - Taman Alat BMKG" />

            <div className="min-h-screen w-full relative flex flex-col justify-between px-4 py-4 sm:px-8 sm:py-6 font-sans selection:bg-blue-600 selection:text-white overflow-hidden">
                {/* BACKGROUND PANORAMIK TAMAN ALAT BMKG (DI-ZOOM) */}
                <div
                    className="absolute inset-0 bg-cover bg-center scale-[1.50] transition-transform duration-500"
                    style={{ backgroundImage: `url('/images/virtual_tour_360.png')` }}
                />

                {/* OVERLAY RINGAN AGAR ALAT-ALAT TETAP JELAS TERLIHAT */}
                <div className="absolute inset-0 bg-slate-950/35" />
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950/55 via-transparent to-slate-950/65" />

                {/* TOP BAR */}
                <header className="relative z-10 w-full max-w-6xl mx-auto flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 bg-slate-950/55 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-white/15 shadow-lg">
                        <div className="bg-white p-1.5 rounded-xl flex items-center justify-center shrink-0">
                            <img
                                src="/images/logo-bmkg.png"
                                alt="Logo BMKG"
                                className="h-8 w-auto object-contain"
                            />
                        </div>
                        <div className="text-white">
                            <div className="font-black text-sm sm:text-base tracking-tight leading-none">
                                Taman Alat <span className="text-sky-300">BMKG</span>
                            </div>
                            <div className="text-[10px] font-semibold text-sky-100/85 tracking-wider uppercase mt-0.5">
                                Stasiun Meteorologi Juanda Sidoarjo
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                        <div className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-200 bg-slate-950/55 backdrop-blur-md px-3 py-2 rounded-xl border border-white/15 font-medium">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            <span>Server Aktif</span>
                        </div>

                        <Link
                            href="/"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-sky-200 transition-all bg-slate-950/55 hover:bg-slate-900/75 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/20 shadow-sm"
                        >
                            <svg className="w-4 h-4 text-sky-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            <span>Beranda</span>
                        </Link>
                    </div>
                </header>

                {/* CENTERED LOGIN CARD (COMPACT & RAPI) */}
                <main className="relative z-10 w-full max-w-[410px] mx-auto my-auto py-3">
                    <div className="bg-white backdrop-blur-md rounded-2xl shadow-2xl shadow-black/45 border border-white p-5 sm:p-6">
                        {/* Header Card */}
                        <div className="mb-4 text-center">
                            <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-blue-100">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                                Portal Admin
                            </span>
                            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-1.5">
                                Masuk ke Portal
                            </h1>
                            <p className="text-slate-600 text-xs mt-1">
                                Masukkan username dan kata sandi pengamat atau admin BMKG.
                            </p>
                        </div>

                        {/* Flash Status */}
                        {status && (
                            <div className="mb-4 p-3 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2">
                                <span>✅</span>
                                <span>{status}</span>
                            </div>
                        )}

                        {/* Form */}
                        <form onSubmit={submit} className="space-y-3.5">
                            {/* Username */}
                            <div>
                                <label
                                    htmlFor="username"
                                    className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1"
                                >
                                    Username
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </div>
                                    <input
                                        id="username"
                                        type="text"
                                        name="username"
                                        value={data.username}
                                        autoComplete="username"
                                        autoFocus
                                        placeholder="Ketik username Anda..."
                                        onChange={(e) => setData('username', e.target.value)}
                                        className={`w-full pl-9 pr-3.5 py-2.5 bg-white text-slate-900 placeholder-slate-400 text-sm rounded-xl border transition-all focus:outline-none focus:ring-2 ${
                                            errors.username
                                                ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-500/20'
                                                : 'border-slate-200 focus:border-blue-600 focus:ring-blue-600/20 hover:border-slate-300'
                                        }`}
                                    />
                                </div>
                                <InputError message={errors.username} className="mt-1 text-rose-600 text-xs font-medium" />
                            </div>

                            {/* Password */}
                            <div>
                                <label
                                    htmlFor="password"
                                    className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1"
                                >
                                    Kata Sandi
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                        </svg>
                                    </div>
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        value={data.password}
                                        autoComplete="current-password"
                                        placeholder="Masukkan kata sandi..."
                                        onChange={(e) => setData('password', e.target.value)}
                                        className={`w-full pl-9 pr-10 py-2.5 bg-white text-slate-900 placeholder-slate-400 text-sm rounded-xl border transition-all focus:outline-none focus:ring-2 ${
                                            errors.password
                                                ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-500/20'
                                                : 'border-slate-200 focus:border-blue-600 focus:ring-blue-600/20 hover:border-slate-300'
                                        }`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                                        tabIndex="-1"
                                        aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                                    >
                                        {showPassword ? (
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                                            </svg>
                                        ) : (
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                                <InputError message={errors.password} className="mt-1 text-rose-600 text-xs font-medium" />
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={processing}
                                className={`w-full py-2.5 px-4 mt-1 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md shadow-blue-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer ${
                                    processing ? 'opacity-70 cursor-not-allowed' : ''
                                }`}
                            >
                                {processing ? (
                                    <>
                                        <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        <span>Memverifikasi...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Masuk ke Dashboard</span>
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    </>
                                )}
                            </button>
                        </form>

                        {/* Footer Card */}
                        <div className="mt-4 pt-3.5 border-t border-slate-200/80 text-center">
                            <p className="text-[11px] text-slate-500">
                                Khusus pengamat & administrator resmi BMKG • SSL Terenkripsi
                            </p>
                        </div>
                    </div>
                </main>

                {/* BOTTOM BAR */}
                <footer className="relative z-10 w-full max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/90 bg-slate-950/50 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
                    <span>&copy; 2026 BMKG. Seluruh hak cipta dilindungi.</span>
                    <span>Virtual Tour 360° &bull; Laboratorium Simulasi &bull; Keamanan Data</span>
                </footer>
            </div>
        </>
    );
}
