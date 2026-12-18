import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from '@inertiajs/react';

const AUTO_ADVANCE_MS = 6000;

function CategoryIcon({ category, className = 'h-6 w-6' }) {
    const key = (category || '').toLowerCase();

    if (key.includes('klimatologi')) {
        return (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4" strokeWidth="1.8" />
                <path strokeLinecap="round" strokeWidth="1.8" d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4l1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4l1.4-1.4" />
            </svg>
        );
    }

    if (key.includes('geofisika')) {
        return (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M2 12h4l3 7 4-14 3 7h6" />
            </svg>
        );
    }

    if (key.includes('meteorologi')) {
        return (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M6.5 18a4.5 4.5 0 01-.9-8.9A6 6 0 0117 8.7a4 4 0 01-.4 8H6.5z" />
            </svg>
        );
    }

    return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" strokeWidth="1.8" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 12l4-3m-4 3l-2 5" />
        </svg>
    );
}

const isVideoMedia = (path) => {
    if (!path) return false;
    return /\.(mp4|webm|ogg|mov)$/i.test(path);
};

function FeaturedVisual({ instrument, onVideoEnded }) {
    const videoRef = useRef(null);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.currentTime = 0;
            videoRef.current.play().catch(() => {
                // Ignore autoplay policy rejection if any
            });
        }
    }, [instrument.image_url]);

    if (instrument.image_url) {
        if (isVideoMedia(instrument.image_url)) {
            return (
                <div className="relative h-full w-full bg-slate-950 flex items-center justify-center overflow-hidden">
                    <video
                        ref={videoRef}
                        src={instrument.image_url}
                        autoPlay
                        muted
                        loop
                        playsInline
                        onEnded={onVideoEnded}
                        className="h-full w-full object-contain object-center"
                    />
                </div>
            );
        }

        return (
            <img
                src={instrument.image_url}
                alt={instrument.name}
                loading="lazy"
                className="h-full w-full object-contain object-center"
            />
        );
    }

    return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-white to-gray-100 text-gray-300">
            <CategoryIcon category={instrument.category} className="h-20 w-20" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-400">
                {instrument.category || 'Instrumen'}
            </span>
        </div>
    );
}

function Thumbnail({ instrument }) {
    if (instrument.image_url) {
        if (isVideoMedia(instrument.image_url)) {
            return (
                <div className="relative h-full w-full bg-slate-900 flex items-center justify-center">
                    <video
                        src={instrument.image_url}
                        muted
                        playsInline
                        className="h-full w-full object-cover"
                    />
                    <span className="absolute inset-0 bg-black/30 flex items-center justify-center text-white text-[9px] font-bold">
                        ▶
                    </span>
                </div>
            );
        }
        return <img src={instrument.image_url} alt={instrument.name} loading="lazy" className="h-full w-full object-cover" />;
    }

    return (
        <span className="flex h-full w-full items-center justify-center bg-gray-100 text-gray-400">
            <CategoryIcon category={instrument.category} className="h-5 w-5" />
        </span>
    );
}

function InfoRow({ label, value, icon }) {
    if (!value) return null;

    return (
        <div className="flex gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                {icon}
            </span>
            <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">{label}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-gray-700">{value}</dd>
            </div>
        </div>
    );
}

export default function InstrumentCarousel({ instruments = [] }) {
    const total = instruments.length;
    const [active, setActive] = useState(0);
    const [reducedMotion, setReducedMotion] = useState(false);
    const timerRef = useRef(null);

    useEffect(() => {
        if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;

        const query = window.matchMedia('(prefers-reduced-motion: reduce)');
        const update = () => setReducedMotion(query.matches);

        update();
        query.addEventListener?.('change', update);
        return () => query.removeEventListener?.('change', update);
    }, []);

    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (total <= 1 || reducedMotion || isPaused) return;

        timerRef.current = setInterval(() => {
            setActive((current) => (current + 1) % total);
        }, AUTO_ADVANCE_MS);

        return () => {
            clearInterval(timerRef.current);
            timerRef.current = null;
        };
    }, [active, total, reducedMotion, isPaused]);

    const queueIndexes = useMemo(() => {
        if (total <= 1) return [];

        const indexes = [];
        for (let step = 1; step < total && indexes.length < 3; step += 1) {
            const index = (active + step) % total;
            if (index !== active && !indexes.includes(index)) indexes.push(index);
        }
        return indexes;
    }, [active, total]);

    if (total === 0) {
        return <p className="py-12 text-center text-gray-400">Belum ada data alat.</p>;
    }

    const current = instruments[active];
    const desktopQueue = queueIndexes.slice(0, 2);
    const mobileQueue = queueIndexes.slice(0, 3);

    const goTo = (index) => setActive(((index % total) + total) % total);
    const pad = (index) => String(index + 1).padStart(2, '0');

    return (
        <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Alat-Alat Taman BMKG"
            className="mx-auto mt-8 w-full max-w-5xl"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <div className="relative">
                <article className="relative z-20 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl shadow-slate-200/60">
                    <div className="h-1.5 w-full bg-gray-100 overflow-hidden">
                        <div
                            key={active}
                            className={`carousel-progress-bar h-full bg-gradient-to-r from-blue-500 to-indigo-600 ${isPaused ? '[animation-play-state:paused]' : ''}`}
                            style={{ '--progress-duration': `${AUTO_ADVANCE_MS}ms` }}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 min-h-[440px]">
                        {/* Media Visual Column */}
                        <div className="relative md:col-span-6 h-72 sm:h-80 md:h-auto min-h-[300px] bg-slate-950 overflow-hidden flex items-center justify-center">
                            <div key={active} className="carousel-fade h-full w-full">
                                <FeaturedVisual instrument={current} />
                            </div>

                            <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-slate-900/80 border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur-md z-10">
                                <CategoryIcon category={current.category} className="h-3.5 w-3.5 text-blue-400" />
                                {current.category}
                            </span>

                            <div className="absolute bottom-4 left-5 flex items-baseline gap-1 bg-black/60 backdrop-blur-md px-3 py-1 rounded-xl border border-white/10 z-10">
                                <span className="text-2xl font-black text-white">{pad(active)}</span>
                                <span className="text-xs font-medium text-gray-400">/ {pad(total - 1)}</span>
                            </div>
                        </div>

                        {/* Content Description Column */}
                        <div className="md:col-span-6 p-7 sm:p-9 md:p-10 flex flex-col justify-between bg-white">
                            <div key={active} className="carousel-fade flex flex-col">
                                <div className="flex items-center justify-between gap-2 mb-2">
                                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                                        Informasi Instrumen
                                    </span>
                                    <span className="text-xs text-gray-400">
                                        Taman Alat BMKG
                                    </span>
                                </div>

                                <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
                                    {current.name}
                                </h3>

                                {current.description && (
                                    <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-gray-600 font-normal">
                                        {current.description}
                                    </p>
                                )}

                                <div className="mt-6 space-y-3.5 pt-5 border-t border-gray-100">
                                    {current.function && (
                                        <div className="flex items-start gap-3 bg-slate-50/70 p-3.5 rounded-2xl border border-gray-100">
                                            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white text-sm shadow-sm shadow-blue-500/30">
                                                🎯
                                            </span>
                                            <div>
                                                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">Fungsi Utama</h4>
                                                <p className="mt-0.5 text-xs sm:text-sm leading-relaxed text-gray-700 font-medium">
                                                    {current.function}
                                                </p>
                                            </div>
                                        </div>
                                    )}

                                    {current.working_principle && (
                                        <div className="flex items-start gap-3 bg-slate-50/70 p-3.5 rounded-2xl border border-gray-100">
                                            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white text-sm shadow-sm shadow-indigo-500/30">
                                                ⚙️
                                            </span>
                                            <div>
                                                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">Cara Kerja</h4>
                                                <p className="mt-0.5 text-xs sm:text-sm leading-relaxed text-gray-700 font-medium">
                                                    {current.working_principle}
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Action Buttons: Virtual Tour & Informasi Alat */}
                                <div className="mt-6 pt-5 border-t border-gray-100 flex flex-wrap items-center gap-3">
                                    <Link
                                        href={`/informasi-alat?id=${current.id}`}
                                        className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                                    >
                                        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                        </svg>
                                        <span>Informasi Alat</span>
                                    </Link>

                                    <Link
                                        href={`/virtual-tour?id=${current.id}`}
                                        className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-300 text-slate-700 hover:text-blue-700 font-bold text-xs sm:text-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
                                    >
                                        <svg className="w-4 h-4 shrink-0 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <span>Virtual Tour 360°</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </article>
            </div>

            <div className="mt-5 flex gap-3 overflow-x-auto pb-2 carousel-scrollbar sm:hidden">
                {mobileQueue.map((index) => {
                    const instrument = instruments[index];
                    return (
                        <button
                            type="button"
                            key={instrument.id}
                            onClick={() => goTo(index)}
                            className="flex shrink-0 items-center gap-3 rounded-xl border border-gray-200 bg-white px-3 py-2 shadow-sm"
                        >
                            <span className="h-9 w-9 shrink-0 overflow-hidden rounded-lg">
                                <Thumbnail instrument={instrument} />
                            </span>
                            <span className="text-left">
                                <span className="block whitespace-nowrap text-xs font-semibold text-gray-800">{instrument.name}</span>
                                <span className="block text-[11px] text-blue-600">{instrument.category}</span>
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Controls & Pagination */}
            <div className="mt-8 flex items-center justify-between gap-4 max-w-lg mx-auto">
                <button
                    type="button"
                    onClick={() => goTo(active - 1)}
                    aria-label="Alat sebelumnya"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-gray-200 bg-white text-gray-700 shadow-sm transition-all hover:bg-blue-600 hover:text-white hover:border-blue-600 hover:scale-105 active:scale-95 focus:outline-none"
                >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                <div className="flex flex-col items-center gap-2">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-widest tabular-nums">
                        <span className="text-blue-600 font-extrabold text-sm">{pad(active)}</span> / {pad(total - 1)}
                    </span>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                        {instruments.map((instrument, index) => (
                            <button
                                type="button"
                                key={instrument.id}
                                onClick={() => goTo(index)}
                                aria-label={`Tampilkan ${instrument.name}`}
                                aria-current={index === active}
                                className={
                                    index === active
                                        ? 'h-2.5 w-7 rounded-full bg-blue-600 shadow-sm transition-all duration-300'
                                        : 'h-2 w-2 rounded-full bg-gray-300 hover:bg-blue-300 transition-all'
                                }
                            />
                        ))}
                    </div>
                </div>

                <button
                    type="button"
                    onClick={() => goTo(active + 1)}
                    aria-label="Alat berikutnya"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-gray-200 bg-white text-gray-700 shadow-sm transition-all hover:bg-blue-600 hover:text-white hover:border-blue-600 hover:scale-105 active:scale-95 focus:outline-none"
                >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>
        </div>
    );
}
