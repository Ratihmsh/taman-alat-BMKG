import React, { useState, useEffect, useRef } from 'react';
import { Head, Link } from '@inertiajs/react';
import { Pannellum } from 'pannellum-react';
import axios from 'axios';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error in VirtualTour", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 text-red-500 bg-red-50 rounded-xl border border-red-200">
          <h1 className="font-bold text-lg mb-2">Terjadi kesalahan pada Viewer 360.</h1>
          <pre className="text-sm overflow-x-auto">{this.state.error && this.state.error.toString()}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function VirtualTour({ tourSpot, initialInstruments = [], focusInstrumentId = null, openPopup = false }) {
    const [instruments, setInstruments] = useState(initialInstruments);
    const [selectedInstrumentId, setSelectedInstrumentId] = useState(
        openPopup && focusInstrumentId ? Number(focusInstrumentId) : null
    );
    const [showDrawer, setShowDrawer] = useState(false);
    const audioRef = useRef(null);

    const focusInstrument = focusInstrumentId
        ? (instruments.find((inst) => inst.id === Number(focusInstrumentId)) ||
           initialInstruments.find((inst) => inst.id === Number(focusInstrumentId)) ||
           null)
        : null;

    const initialPitch =
        focusInstrument && focusInstrument.pitch !== null && focusInstrument.pitch !== undefined
            ? Number(focusInstrument.pitch)
            : 0;
    const initialYaw =
        focusInstrument && focusInstrument.yaw !== null && focusInstrument.yaw !== undefined
            ? Number(focusInstrument.yaw)
            : 0;
    const initialHfov = focusInstrument ? 75 : 100;

    const selectedInstrument = selectedInstrumentId
        ? instruments.find((inst) => inst.id === selectedInstrumentId) || null
        : null;

    const isVideoMedia = (path) => {
        if (!path) return false;
        return /\.(mp4|webm|ogg|mov)$/i.test(path);
    };

    useEffect(() => {
        setInstruments(Array.isArray(initialInstruments) ? initialInstruments : []);
        // Selalu sinkronkan data terbaru dari API agar audio/media dan status aktif terbaru langsung diterapkan
        axios.get('/api/instruments')
            .then(response => {
                if (Array.isArray(response.data)) {
                    setInstruments(response.data);
                }
            })
            .catch(error => console.error("Error fetching instruments:", error));
    }, [initialInstruments]);

    // Handle klik hotspot -> buka modal popup ringkas
    const handleHotspotClick = (instrument) => {
        setSelectedInstrumentId(instrument.id);
    };

    const closePopup = () => {
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }
        setSelectedInstrumentId(null);
    };

    // Putar audio otomatis saat modal popup terbuka dan instrumen memiliki audio
    useEffect(() => {
        if (selectedInstrument?.audio_path && audioRef.current) {
            audioRef.current.currentTime = 0;
            const playPromise = audioRef.current.play();
            if (playPromise !== undefined) {
                playPromise.catch(() => {
                    // Diabaikan jika browser memblokir autoplay sebelum ada interaksi
                });
            }
        }
    }, [selectedInstrument?.id, selectedInstrument?.audio_path]);

    const tourImage = tourSpot?.image_path || '/images/virtual_tour_360.png';

    // Helper untuk memisahkan deskripsi & fungsi jika formatnya tergabung
    const parseShortInfo = (inst) => {
        if (!inst) return { desc: '', func: '', work: '' };
        
        let desc = inst.description || '';
        let func = inst.function || '';
        let work = inst.working_principle || '';

        if (!func && desc.includes('Fungsi:')) {
            const parts = desc.split(/Fungsi:\s*/i);
            desc = parts[0]?.trim() || '';
            func = parts[1]?.trim() || '';
        }

        return { desc, func, work };
    };

    return (
        <>
            <Head title="Virtual Tour 360° - Taman Alat BMKG Juanda" />

            <div className="relative w-screen h-screen overflow-hidden bg-gray-950 select-none">
                {/* 360 Panorama Viewer */}
                <ErrorBoundary>
                    <Pannellum
                        width="100%"
                        height="100vh"
                        image={tourImage}
                        haov={360}
                        vaov={180}
                        vOffset={0}
                        pitch={initialPitch}
                        yaw={initialYaw}
                        hfov={initialHfov}
                        minHfov={40}
                        maxHfov={125}
                        minPitch={-90}
                        maxPitch={90}
                        showZoomCtrl={true}
                        showFullscreenCtrl={true}
                        autoLoad={true}
                    >
                        {instruments
                            .filter(inst => inst.pitch !== null && inst.yaw !== null)
                            .map(inst => (
                                <Pannellum.Hotspot
                                    key={inst.id}
                                    type="custom"
                                    cssClass="bmkg-red-marker"
                                    pitch={Number(inst.pitch)}
                                    yaw={Number(inst.yaw)}
                                    text={inst.name}
                                    handleClick={() => handleHotspotClick(inst)}
                                />
                        ))}
                    </Pannellum>
                </ErrorBoundary>

                {/* Floating Top Navigation Bar */}
                <div className="absolute top-4 left-4 right-4 z-40 flex items-center justify-between pointer-events-none">
                    <div className="flex items-center gap-3 pointer-events-auto">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 bg-white/90 hover:bg-white text-gray-800 font-semibold px-4 py-2.5 rounded-full shadow-lg backdrop-blur-md transition-all transform hover:scale-105 text-sm border border-white/40"
                        >
                            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            <span>Kembali ke Beranda</span>
                        </Link>

                        <div className="hidden sm:flex items-center bg-gray-900/80 backdrop-blur-md text-white px-4 py-2 rounded-full shadow-lg border border-white/10 text-xs font-medium">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse mr-2"></span>
                            {focusInstrument ? (
                                <span>Fokus: <strong className="text-amber-300">{focusInstrument.name}</strong></span>
                            ) : (
                                <span>Taman Alat BMKG &bull; 360° Interactive Tour</span>
                            )}
                        </div>
                    </div>

                    <div className="pointer-events-auto flex items-center gap-2">
                        <Link
                            href="/informasi-alat"
                            className="inline-flex items-center gap-2 bg-white/90 hover:bg-white text-gray-800 font-semibold px-4 py-2.5 rounded-full shadow-lg backdrop-blur-md transition-all hover:scale-105 text-sm border border-white/40"
                        >
                            <span>📖</span>
                            <span className="hidden sm:inline">Katalog Alat</span>
                        </Link>

                        <button
                            onClick={() => setShowDrawer(!showDrawer)}
                            className="inline-flex items-center gap-2 bg-blue-600/90 hover:bg-blue-600 text-white font-medium px-4 py-2.5 rounded-full shadow-lg backdrop-blur-md transition-all hover:scale-105 text-sm border border-blue-400/30 cursor-pointer"
                        >
                            <span>📍</span>
                            <span className="hidden sm:inline">Daftar Titik Alat</span>
                            <span className="bg-white/20 text-xs px-2 py-0.5 rounded-full font-bold">
                                {instruments.filter(i => i.pitch !== null && i.yaw !== null).length}
                            </span>
                        </button>
                    </div>
                </div>

                {/* Bottom Floating Hint Bar */}
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 pointer-events-none hidden md:block">
                    <div className="bg-gray-900/80 backdrop-blur-md text-white/90 text-xs px-5 py-2.5 rounded-full shadow-xl border border-white/10 flex items-center gap-4">
                        <span className="flex items-center gap-1.5">
                            <span>🔄</span> Geser layar untuk berputar 360°
                        </span>
                        <span className="text-white/30">&bull;</span>
                        <span className="flex items-center gap-1.5">
                            <span>🔍</span> Scroll mouse untuk zoom
                        </span>
                        <span className="text-white/30">&bull;</span>
                        <span className="flex items-center gap-1.5 text-amber-300 font-medium">
                            <span>🔴</span> Klik titik penanda pada alat untuk membuka popup
                        </span>
                    </div>
                </div>

                {/* Sliding Instruments Drawer */}
                {showDrawer && (
                    <div
                        className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex justify-end"
                        onClick={() => setShowDrawer(false)}
                    >
                        <div
                            className="w-full max-w-md bg-white h-full shadow-2xl p-6 overflow-y-auto flex flex-col"
                            onClick={e => e.stopPropagation()}
                        >
                            <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-4">
                                <div>
                                    <h2 className="text-lg font-bold text-gray-900">Titik Instrumen Taman Alat</h2>
                                    <p className="text-xs text-gray-500">Klik salah satu alat untuk membuka pop-up informasinya</p>
                                </div>
                                <button
                                    onClick={() => setShowDrawer(false)}
                                    className="text-gray-400 hover:text-gray-700 p-2 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            <div className="flex-1 space-y-3">
                                {instruments.map((inst, idx) => {
                                    const { desc, func } = parseShortInfo(inst);
                                    const hasCoord = inst.pitch !== null && inst.yaw !== null;

                                    return (
                                        <div
                                            key={inst.id}
                                            onClick={() => {
                                                handleHotspotClick(inst);
                                                setShowDrawer(false);
                                            }}
                                            className="p-3.5 rounded-xl border border-gray-150 bg-gray-50 hover:bg-blue-50/70 hover:border-blue-300 transition-all cursor-pointer group"
                                        >
                                            <div className="flex items-center justify-between gap-2 mb-1.5">
                                                <h3 className="font-bold text-sm text-gray-800 group-hover:text-blue-700 flex items-center gap-1.5">
                                                    <span className={`w-5 h-5 rounded-full text-[10px] flex items-center justify-center font-bold ${
                                                        hasCoord ? 'bg-blue-100 text-blue-700' : 'bg-gray-200 text-gray-500'
                                                    }`}>
                                                        {idx + 1}
                                                    </span>
                                                    <span>{inst.name}</span>
                                                </h3>
                                                {inst.category && (
                                                    <span className="text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full font-semibold shrink-0">
                                                        {inst.category}
                                                    </span>
                                                )}
                                            </div>
                                            {desc && (
                                                <p className="text-xs text-gray-600 line-clamp-2 mb-1">
                                                    {desc}
                                                </p>
                                            )}
                                            {func && (
                                                <p className="text-[11px] text-blue-800 bg-blue-50/80 p-1.5 rounded-lg border border-blue-100 line-clamp-2">
                                                    <strong>Fungsi:</strong> {func}
                                                </p>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}

                {/* MODAL POPUP RINGKAS ALAT (Saat Hotspot Diklik) */}
                {selectedInstrument && (
                    <div
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn"
                        onClick={closePopup}
                    >
                        <div
                            className="bg-white rounded-3xl shadow-2xl w-full max-w-lg relative overflow-hidden flex flex-col max-h-[90vh] border border-slate-100"
                            onClick={e => e.stopPropagation()}
                        >
                            {/* Header Popup dengan gradasi khas BMKG */}
                            <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white p-5 pr-12 relative shrink-0">
                                <button
                                    onClick={closePopup}
                                    className="absolute top-4 right-4 text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
                                    title="Tutup"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>

                                <div className="flex items-center gap-2 mb-1.5">
                                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-blue-500/30 text-blue-200 border border-blue-400/30">
                                        {selectedInstrument.category || 'Meteorologi'}
                                    </span>
                                    <span className="text-[11px] text-blue-200/80 font-medium flex items-center gap-1">
                                        <span>📍</span> Titik Taman Alat
                                    </span>
                                </div>
                                <h2 className="text-xl font-extrabold text-white tracking-tight leading-snug">
                                    {selectedInstrument.name}
                                </h2>
                            </div>

                            {/* Body Popup: Hanya Foto/Video dan Audio Penjelasan */}
                            <div className="p-6 overflow-y-auto space-y-4 text-sm flex-1">
                                {/* Media Foto / Video */}
                                {selectedInstrument.image_path ? (
                                    isVideoMedia(selectedInstrument.image_path) ? (
                                        <div className="flex justify-center">
                                            <div className="rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 shadow-inner inline-flex items-center justify-center max-w-full">
                                                <video 
                                                    src={selectedInstrument.image_path} 
                                                    controls 
                                                    autoPlay 
                                                    muted 
                                                    loop 
                                                    playsInline 
                                                    className="max-w-full max-h-[55vh] w-auto h-auto object-contain block" 
                                                />
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex justify-center">
                                            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xs bg-slate-50 inline-flex items-center justify-center max-w-full">
                                                <img 
                                                    src={selectedInstrument.image_path} 
                                                    alt={selectedInstrument.name} 
                                                    className="max-w-full max-h-[55vh] w-auto h-auto object-contain block" 
                                                />
                                            </div>
                                        </div>
                                    )
                                ) : (
                                    <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 h-44 flex items-center justify-center text-slate-400 text-xs">
                                        Foto atau video alat belum tersedia.
                                    </div>
                                )}

                                {/* Audio Penjelasan */}
                                <div className="p-3.5 bg-indigo-50/70 rounded-2xl border border-indigo-150">
                                    <p className="text-xs font-bold text-indigo-900 mb-2 flex items-center gap-1.5">
                                        <span>🔊</span> Audio Penjelasan:
                                    </p>
                                    {selectedInstrument.audio_path ? (
                                        <audio
                                            ref={audioRef}
                                            key={selectedInstrument.audio_path}
                                            controls
                                            autoPlay
                                            preload="auto"
                                            src={selectedInstrument.audio_path}
                                            className="w-full"
                                        />
                                    ) : (
                                        <p className="text-xs text-indigo-400 italic">
                                            Audio penjelasan belum tersedia.
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Footer Popup dengan Tombol Aksi */}
                            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2 shrink-0">
                                <button
                                    type="button"
                                    onClick={closePopup}
                                    className="px-4 py-2.5 rounded-xl text-slate-600 hover:text-slate-800 text-xs font-semibold hover:bg-slate-200/60 transition cursor-pointer"
                                >
                                    Tutup
                                </button>

                                <Link
                                    href={`/detail-kerja-alat/${selectedInstrument.id}`}
                                    className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-md flex items-center gap-1.5 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
                                >
                                    <span>🔬</span>
                                    <span>Lihat Detail Cara Kerja</span>
                                    <span>&rarr;</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
