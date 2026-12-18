import AdminLayout from '@/Layouts/AdminLayout';
import { Head, router, useForm } from '@inertiajs/react';
import { Pannellum } from 'pannellum-react';
import React, { useState, useRef } from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("ErrorBoundary caught an error in TourSpots", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="p-8 text-red-500 bg-red-50 rounded-xl border border-red-200">
                    <h1 className="font-bold text-lg mb-2">Terjadi kesalahan saat memuat Viewer 360.</h1>
                    <pre className="text-sm overflow-x-auto">{this.state.error && this.state.error.toString()}</pre>
                </div>
            );
        }
        return this.props.children;
    }
}

export default function TourSpots({ tourSpots = [], instruments = [] }) {
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState(null);
    const [previewSpot, setPreviewSpot] = useState(null);

    // Visual Hotspot Placement State
    const [placingInstrument, setPlacingInstrument] = useState(null);
    const [currentSpotForHotspots, setCurrentSpotForHotspots] = useState(null);
    const [tempCoords, setTempCoords] = useState(null); // { pitch, yaw }
    const [savingCoords, setSavingCoords] = useState(false);
    const pannellumRef = useRef(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        description: '',
        is_published: true,
        order: 1,
        image_path: null,
    });

    const openEdit = (spot) => {
        setEditing(spot);
        setData({
            name: spot.name,
            description: spot.description ?? '',
            is_published: true, // Auto Published
            order: spot.order ?? 1,
            image_path: null,
        });
        setShowModal(true);
    };

    const submit = (e) => {
        e.preventDefault();
        const onSuccess = () => setShowModal(false);
        if (editing) {
            // Using post with _method PUT to reliably handle file uploads in Laravel
            router.post(`/admin/tour-spots/${editing.id}`, {
                _method: 'put',
                name: data.name,
                description: data.description,
                order: data.order,
                is_published: 1,
                image_path: data.image_path,
            }, {
                onSuccess,
                forceFormData: true,
            });
        }
    };

    // Open Interactive 360 Marker Placement Modal
    const openHotspotPicker = (instrument) => {
        const spot = tourSpots[0] || null;
        setCurrentSpotForHotspots(spot);
        setPlacingInstrument(instrument);
        if (instrument.pitch !== null && instrument.yaw !== null) {
            setTempCoords({ pitch: Number(instrument.pitch), yaw: Number(instrument.yaw) });
        } else {
            setTempCoords(null);
        }
    };

    // Handle click inside the 360 panorama canvas
    const handlePanoramaClick = (event) => {
        try {
            if (pannellumRef.current) {
                const viewer = pannellumRef.current.getViewer();
                if (viewer && typeof viewer.mouseEventToCoords === 'function') {
                    const coords = viewer.mouseEventToCoords(event);
                    if (coords && coords.length >= 2) {
                        const pitch = Math.round(coords[0] * 100) / 100;
                        const yaw = Math.round(coords[1] * 100) / 100;
                        
                        // Update state for Save button & coordinate display
                        setTempCoords({ pitch, yaw });

                        // Dynamically move the placing hotspot immediately without re-rendering Pannellum!
                        try {
                            viewer.removeHotSpot('active-placing-spot');
                        } catch (e) {}

                        viewer.addHotSpot({
                            id: 'active-placing-spot',
                            pitch: pitch,
                            yaw: yaw,
                            cssClass: 'bmkg-active-placing',
                            createTooltipFunc: (hotSpotDiv) => {
                                const span = document.createElement('span');
                                span.innerHTML = `📍 Titik Baru: ${placingInstrument?.name || 'Alat'}`;
                                hotSpotDiv.appendChild(span);
                            }
                        });
                    }
                }
            }
        } catch (err) {
            console.error("Gagal mendapatkan koordinat dari klik panorama:", err);
        }
    };

    // Collect valid initial hotspots for other instruments
    const renderHotspots = () => {
        return instruments
            .filter(i => i.id !== placingInstrument?.id && i.pitch !== null && i.yaw !== null)
            .map(i => (
                <Pannellum.Hotspot
                    key={`ref-${i.id}`}
                    type="custom"
                    cssClass="bmkg-red-marker opacity-40 hover:opacity-100"
                    pitch={Number(i.pitch)}
                    yaw={Number(i.yaw)}
                    text={`Alat: ${i.name}`}
                />
            ));
    };
    const saveCoordinates = () => {
        if (!placingInstrument || !tempCoords) return;
        setSavingCoords(true);

        router.patch(`/admin/tour-spots/update-coordinates/${placingInstrument.id}`, {
            pitch: tempCoords.pitch,
            yaw: tempCoords.yaw,
        }, {
            preserveScroll: true,
            onSuccess: () => {
                setSavingCoords(false);
                setPlacingInstrument(null);
                setTempCoords(null);
            },
            onError: () => {
                setSavingCoords(false);
            }
        });
    };

    return (
        <AdminLayout>
            <Head title="Virtual Tour" />

            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Manajemen Virtual Tour 360°</h1>
                    <p className="text-gray-500 text-sm mt-1">Kelola gambar pemandangan 360° dan tentukan titik penanda (hotspot) alat secara visual langsung pada gambar.</p>
                </div>
            </div>

            {/* Tour Spot Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tourSpots.length === 0 ? (
                    <div className="col-span-full bg-white rounded-2xl shadow-lg border border-gray-100 p-10 text-center text-gray-400">
                        Belum ada gambar 360° yang dimuat.
                    </div>
                ) : (
                    tourSpots.map((spot) => (
                        <div key={spot.id} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                            <div className="relative h-48 bg-gray-900 group">
                                {spot.image_path ? (
                                    <img src={spot.image_path} alt={spot.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-500 text-sm">Tidak ada gambar</div>
                                )}
                                <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500 text-white shadow-md flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                                    Published
                                </span>
                            </div>
                            <div className="p-5">
                                <h3 className="font-bold text-gray-900 text-base">{spot.name}</h3>
                                <p className="text-sm text-gray-500 mt-1 line-clamp-2">{spot.description || 'Pemandangan 360° area Taman Alat BMKG.'}</p>

                                <div className="flex items-center gap-2 mt-5">
                                    <button
                                        onClick={() => setPreviewSpot(spot)}
                                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors"
                                    > Preview 360°
                                    </button>
                                    <button
                                        onClick={() => openEdit(spot)}
                                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-sm"
                                    >Ganti Gambar 360°
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Hotspots Section with Visual Placement */}
            <div className="mt-8 bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div>
                        <h2 className="text-lg font-bold text-gray-900">Penempatan Titik (Hotspot) Alat pada Gambar 360°</h2>
                        <p className="text-sm text-gray-500 mt-0.5">
                            Klik tombol <b>"Atur Titik 360°"</b> pada alat yang diinginkan, lalu klik langsung pada titik gambar 360° di mana alat tersebut berada.
                        </p>
                    </div>
                    <span className="text-xs bg-blue-50 text-blue-700 px-3 py-1.5 rounded-xl font-semibold border border-blue-200">
                        {instruments.filter(i => i.pitch !== null && i.yaw !== null).length} dari {instruments.length} Alat Terhubung
                    </span>
                </div>

                {instruments.length === 0 ? (
                    <p className="text-gray-400 text-sm py-4">Belum ada alat aktif.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-sm">
                            <thead>
                                <tr className="border-b border-gray-200 text-left text-gray-500 text-xs uppercase tracking-wider bg-gray-50/70">
                                    <th className="py-3 px-4 font-semibold">Alat</th>
                                    <th className="py-3 px-4 font-semibold">Kategori</th>
                                    <th className="py-3 px-4 font-semibold">Posisi Koordinat (Pitch, Yaw)</th>
                                    <th className="py-3 px-4 font-semibold text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {instruments.map((inst) => {
                                    const hasCoord = inst.pitch !== null && inst.yaw !== null;
                                    return (
                                        <tr key={inst.id} className="hover:bg-gray-50/80 transition-colors">
                                            <td className="py-3 px-4 font-semibold text-gray-900">
                                                {inst.name}
                                            </td>
                                            <td className="py-3 px-4">
                                                <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                    {inst.category ?? '-'}
                                                </span>
                                            </td>
                                            <td className="py-3 px-4">
                                                {hasCoord ? (
                                                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                                                        <span>📍</span> Pitch: {inst.pitch}° | Yaw: {inst.yaw}°
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1 text-xs text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                                                        <span>⚠️</span> Belum ditentukan
                                                    </span>
                                                )}
                                            </td>
                                            <td className="py-3 px-4 text-right">
                                                <button
                                                    onClick={() => openHotspotPicker(inst)}
                                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 transition-colors shadow-2xs"
                                                >
                                                    <span>🎯</span>
                                                    <span>{hasCoord ? 'Ubah Titik 360°' : 'Tentukan Titik 360°'}</span>
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Modal Edit / Ganti Gambar 360 */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4" onClick={() => setShowModal(false)}>
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
                            <div>
                                <h2 className="text-lg font-bold text-gray-900">Ganti Gambar Virtual Tour 360°</h2>
                                <p className="text-xs text-gray-500 mt-0.5">Upload panorama 360° baru untuk halaman Virtual Tour</p>
                            </div>
                            <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-700 text-2xl leading-none">×</button>
                        </div>

                        <form onSubmit={submit} encType="multipart/form-data" className="px-6 py-5 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Area *</label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi Area</label>
                                <textarea
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    rows={2}
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="bg-gray-50 p-4 rounded-xl border border-dashed border-gray-300">
                                <label className="block text-sm font-semibold text-gray-800 mb-1">Pilih File Gambar 360° Baru</label>
                                <p className="text-xs text-gray-500 mb-2">Format: PNG, JPG, JPEG, atau WebP (Rasio equirectangular 2:1 seperti 4096x2048 atau 8192x4096 disarankan).</p>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setData('image_path', e.target.files[0])}
                                    className="w-full text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-600 file:text-white file:font-semibold hover:file:bg-blue-700 cursor-pointer"
                                />
                                {errors.image_path && <p className="text-red-500 text-xs mt-1">{errors.image_path}</p>}
                            </div>

                            <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold disabled:opacity-50 shadow-md"
                                >
                                    {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal Preview 360 */}
            {previewSpot && previewSpot.image_path && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xs p-4" onClick={() => setPreviewSpot(null)}>
                    <div className="w-full h-full max-w-5xl max-h-[85vh] bg-black rounded-2xl overflow-hidden flex flex-col shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between bg-gray-900 text-white px-5 py-3 border-b border-gray-800">
                            <div className="flex items-center gap-2">
                                <span className="font-semibold text-base">{previewSpot.name}</span>
                                <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">Preview Mode</span>
                            </div>
                            <button onClick={() => setPreviewSpot(null)} className="text-gray-300 hover:text-white text-2xl leading-none">×</button>
                        </div>
                        <div className="flex-1 relative overflow-hidden bg-black">
                            <ErrorBoundary>
                                <Pannellum
                                    width="100%"
                                    height="100%"
                                    image={previewSpot.image_path}
                                    pitch={0}
                                    yaw={0}
                                    hfov={100}
                                    autoLoad
                                >
                                    {instruments
                                        .filter(i => i.pitch !== null && i.yaw !== null)
                                        .map(i => (
                                            <Pannellum.Hotspot
                                                key={i.id}
                                                type="custom"
                                                cssClass="bmkg-red-marker"
                                                pitch={Number(i.pitch)}
                                                yaw={Number(i.yaw)}
                                                text={i.name}
                                            />
                                        ))
                                    }
                                </Pannellum>
                            </ErrorBoundary>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal INTERACTIVE VISUAL HOTSPOT PLACEMENT (KLIK LANGSUNG DI GAMBAR 360) */}
            {placingInstrument && currentSpotForHotspots && currentSpotForHotspots.image_path && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4">
                    <div className="w-full h-full max-w-6xl max-h-[92vh] bg-gray-900 rounded-2xl overflow-hidden flex flex-col shadow-2xl border border-white/10">
                        {/* Header Guidance */}
                        <div className="flex items-center justify-between bg-gray-900 text-white px-6 py-4 border-b border-gray-800">
                            <div>
                                <h3 className="text-lg font-bold flex items-center gap-2">
                                    <span>🎯 Menentukan Titik Hotspot untuk:</span>
                                    <span className="text-blue-400 bg-blue-900/50 px-2.5 py-0.5 rounded-lg border border-blue-500/30">
                                        {placingInstrument.name}
                                    </span>
                                </h3>
                                <p className="text-xs text-gray-300 mt-1 flex items-center gap-2">
                                    <span>👉 <b>Cara Pakai:</b> Putar/geser gambar 360° ke posisi alat, lalu <b>KLIK</b> tepat pada alat tersebut untuk menaruh titik penanda merah.</span>
                                </p>
                            </div>
                            <button
                                onClick={() => {
                                    setPlacingInstrument(null);
                                    setTempCoords(null);
                                }}
                                className="text-gray-400 hover:text-white text-2xl leading-none px-2 py-1"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Interactive Pannellum Viewport */}
                        <div className="flex-1 relative bg-black cursor-crosshair">
                            <ErrorBoundary>
                                <Pannellum
                                    ref={pannellumRef}
                                    width="100%"
                                    height="100%"
                                    image={currentSpotForHotspots.image_path}
                                    pitch={placingInstrument.pitch ? Number(placingInstrument.pitch) : 0}
                                    yaw={placingInstrument.yaw ? Number(placingInstrument.yaw) : 0}
                                    hfov={95}
                                    showZoomCtrl={false}
                                    showFullscreenCtrl={false}
                                    autoLoad
                                    onLoad={() => {
                                        if (tempCoords && pannellumRef.current) {
                                            const viewer = pannellumRef.current.getViewer();
                                            if (viewer) {
                                                try { viewer.removeHotSpot('active-placing-spot'); } catch (e) {}
                                                viewer.addHotSpot({
                                                    id: 'active-placing-spot',
                                                    pitch: tempCoords.pitch,
                                                    yaw: tempCoords.yaw,
                                                    cssClass: 'bmkg-active-placing',
                                                    createTooltipFunc: (hotSpotDiv) => {
                                                        const span = document.createElement('span');
                                                        span.innerHTML = `📍 Titik Baru: ${placingInstrument?.name || 'Alat'}`;
                                                        hotSpotDiv.appendChild(span);
                                                    }
                                                });
                                            }
                                        }
                                    }}
                                    onMouseup={handlePanoramaClick}
                                >
                                    {renderHotspots()}
                                </Pannellum>
                            </ErrorBoundary>

                            {/* Floating Crosshair Indicator */}
                            <div className="absolute top-4 right-4 z-30 pointer-events-none">
                                <div className="bg-gray-900/85 backdrop-blur-md text-white text-xs px-4 py-2.5 rounded-xl border border-white/20 shadow-xl">
                                    <div className="flex items-center gap-2">
                                        <span className={`w-2.5 h-2.5 rounded-full ${tempCoords ? 'bg-emerald-400 animate-ping' : 'bg-amber-400'}`}></span>
                                        <span className="font-medium">{tempCoords ? 'Titik berhasil ditandai' : 'Klik pada foto 360° untuk menaruh titik'}</span>
                                    </div>
                                    {tempCoords && (
                                        <div className="mt-1.5 font-mono text-emerald-300 font-bold bg-black/40 px-2 py-1 rounded">
                                            Pitch: {tempCoords.pitch}° | Yaw: {tempCoords.yaw}°
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Footer Controls */}
                        <div className="bg-gray-900 px-6 py-4 border-t border-gray-800 flex items-center justify-between">
                            <div className="text-xs text-gray-400">
                                {tempCoords ? (
                                    <span className="text-emerald-400 font-medium">✓ Titik penanda sudah dipilih. Klik "Simpan Titik Ini" untuk mengonfirmasi.</span>
                                ) : (
                                    <span>Klik pada gambar 360° untuk menentukan letak instrumen.</span>
                                )}
                            </div>
                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setPlacingInstrument(null);
                                        setTempCoords(null);
                                    }}
                                    className="px-4 py-2 rounded-xl border border-gray-700 text-sm font-semibold text-gray-300 hover:bg-gray-800 transition-colors"
                                >
                                    Batal
                                </button>
                                <button
                                    type="button"
                                    disabled={!tempCoords || savingCoords}
                                    onClick={saveCoordinates}
                                    className="px-6 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg flex items-center gap-2"
                                >
                                    {savingCoords ? (
                                        <span>Menyimpan...</span>
                                    ) : (
                                        <>
                                            <span>💾</span>
                                            <span>Simpan Titik Ini</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
