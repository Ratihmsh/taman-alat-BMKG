import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import InstrumentQrCard from '@/Components/InstrumentQrCard';
import BatchQrModal from '@/Components/BatchQrModal';

const categories = ['Meteorologi', 'Klimatologi', 'Geofisika'];

export default function Instruments({ instruments, filters }) {
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState(null);
    const [activeTab, setActiveTab] = useState('umum'); // 'umum' | 'pedoman' | 'langkah' | 'parameter'
    const [filePreview, setFilePreview] = useState(null);
    const [previewType, setPreviewType] = useState(null); // 'image' | 'video'
    const [audioPreview, setAudioPreview] = useState(null);
    const [selectedQrInstrument, setSelectedQrInstrument] = useState(null);
    const [showBatchQr, setShowBatchQr] = useState(false);

    const isVideoMedia = (path) => {
        if (!path) return false;
        return /\.(mp4|webm|ogg|mov)$/i.test(path);
    };

    const { data, setData, post, put, delete: destroy, processing, errors, reset } = useForm({
        name: '',
        description: '',
        function: '',
        working_principle: '',
        guide_title: '',
        observer_tips: '',
        simulation_steps: [],
        measurement_parameters: [],
        category: 'Meteorologi',
        status: 'aktif',
        pitch: '',
        yaw: '',
        image_path: null,
        audio_path: null,
        remove_audio: false,
    });

    const openCreate = () => {
        setEditing(null);
        setActiveTab('umum');
        setFilePreview(null);
        setPreviewType(null);
        setAudioPreview(null);
        reset();
        setShowModal(true);
    };

    const openEdit = (instrument) => {
        setEditing(instrument);
        setActiveTab('umum');
        if (instrument.image_path) {
            setFilePreview(instrument.image_path);
            setPreviewType(isVideoMedia(instrument.image_path) ? 'video' : 'image');
        } else {
            setFilePreview(null);
            setPreviewType(null);
        }
        setAudioPreview(instrument.audio_path || null);
        setData({
            name: instrument.name,
            description: instrument.description ?? '',
            function: instrument.function ?? '',
            working_principle: instrument.working_principle ?? '',
            guide_title: instrument.guide_title ?? '',
            observer_tips: instrument.observer_tips ?? '',
            simulation_steps: Array.isArray(instrument.simulation_steps) ? instrument.simulation_steps : [],
            measurement_parameters: Array.isArray(instrument.measurement_parameters) ? instrument.measurement_parameters : [],
            category: instrument.category ?? 'Meteorologi',
            status: instrument.status ?? 'aktif',
            pitch: instrument.pitch ?? '',
            yaw: instrument.yaw ?? '',
            image_path: null,
            audio_path: null,
            remove_audio: false,
        });
        setShowModal(true);
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setData('image_path', file);

        const isVid = file.type.startsWith('video/') || isVideoMedia(file.name);
        setPreviewType(isVid ? 'video' : 'image');
        setFilePreview(URL.createObjectURL(file));
    };

    const handleAudioChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setData((prev) => ({
            ...prev,
            audio_path: file,
            remove_audio: false,
        }));
        setAudioPreview(URL.createObjectURL(file));
    };

    const handleRemoveAudio = () => {
        setData((prev) => ({
            ...prev,
            audio_path: null,
            remove_audio: true,
        }));
        setAudioPreview(null);
    };

    const submit = (e) => {
        e.preventDefault();
        if (editing) {
            // Use router.post with _method: 'put' when uploading files with Inertia
            if (data.image_path instanceof File || data.audio_path instanceof File) {
                const payload = {
                    ...data,
                    _method: 'put',
                    simulation_steps: JSON.stringify(data.simulation_steps || []),
                    measurement_parameters: JSON.stringify(data.measurement_parameters || []),
                };
                if (!(payload.image_path instanceof File)) delete payload.image_path;
                if (!(payload.audio_path instanceof File)) delete payload.audio_path;

                router.post(`/admin/instruments/${editing.id}`, payload, {
                    forceFormData: true,
                    onSuccess: () => setShowModal(false),
                });
            } else {
                put(`/admin/instruments/${editing.id}`, {
                    onSuccess: () => setShowModal(false),
                });
            }
        } else {
            const payload = {
                ...data,
                simulation_steps: JSON.stringify(data.simulation_steps || []),
                measurement_parameters: JSON.stringify(data.measurement_parameters || []),
            };
            if (!(payload.image_path instanceof File)) delete payload.image_path;
            if (!(payload.audio_path instanceof File)) delete payload.audio_path;

            router.post('/admin/instruments', payload, {
                forceFormData: true,
                onSuccess: () => setShowModal(false),
            });
        }
    };



    return (
        <AdminLayout>
            <Head title="Data Alat" />

            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Manajemen Data Alat</h1>
                    <p className="text-gray-500 text-sm mt-1">Kelola data informasi, media foto/audio, serta koordinat titik Virtual Tour 360° instrumen BMKG.</p>
                </div>
                <div className="flex items-center gap-3">
                    {/* <button
                        type="button"
                        onClick={() => setShowBatchQr(true)}
                        className="inline-flex items-center gap-2 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs px-3.5 py-2.5 rounded-xl font-bold shadow-2xs transition cursor-pointer"
                    >
                        <span>🖨️</span>
                        <span>Cetak Batch QR Code</span>
                    </button>
                    <button
                        type="button"
                        onClick={openCreate}
                        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs px-4 py-2.5 rounded-xl font-bold shadow-sm transition cursor-pointer"
                    >
                        <span>➕</span>
                        <span>Tambah Alat</span>
                    </button> */}
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full text-sm">
                        <thead>
                            <tr className="bg-gray-50 text-left text-gray-500 text-xs uppercase tracking-wider">
                                <th className="px-4 py-3 font-medium">Alat</th>
                                <th className="px-4 py-3 font-medium">Kategori</th>
                                <th className="px-4 py-3 font-medium">Foto / Video</th>
                                <th className="px-4 py-3 font-medium text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {instruments.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="px-4 py-10 text-center text-gray-400">
                                        Belum ada data alat.
                                    </td>
                                </tr>
                            ) : (
                                instruments.map((instrument) => (
                                    <tr key={instrument.id} className={`border-t border-gray-100 hover:bg-gray-50 ${instrument.status !== 'aktif' ? 'bg-gray-50/70 opacity-75' : ''}`}>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-2">
                                                <p className="font-semibold text-gray-900">{instrument.name}</p>
                                                <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                                    instrument.status === 'aktif'
                                                        ? 'bg-emerald-100 text-emerald-700'
                                                        : 'bg-amber-100 text-amber-700'
                                                }`}>
                                                    {instrument.status === 'aktif' ? 'Aktif' : 'Nonaktif'}
                                                </span>
                                            </div>
                                            <p className="text-xs text-gray-500 line-clamp-1">{instrument.description}</p>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="inline-block px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                                                {instrument.category ?? '-'}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3">
                                            {instrument.image_path ? (
                                                isVideoMedia(instrument.image_path) ? (
                                                    <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-slate-900 border border-slate-200 shadow-2xs group flex items-center justify-center">
                                                        <video
                                                            src={instrument.image_path}
                                                            muted
                                                            playsInline
                                                            className="w-full h-full object-cover"
                                                        />
                                                        <span className="absolute bottom-1 right-1 bg-black/70 backdrop-blur-xs text-white text-[9px] font-bold px-1 rounded flex items-center gap-0.5">
                                                            ▶ Vid
                                                        </span>
                                                    </div>
                                                ) : (
                                                    <img
                                                        src={instrument.image_path}
                                                        alt={instrument.name}
                                                        className="w-14 h-14 object-cover rounded-xl border border-slate-200 shadow-2xs"
                                                    />
                                                )
                                            ) : (
                                                <div className="w-14 h-14 rounded-xl bg-slate-100 border border-dashed border-slate-300 flex items-center justify-center text-slate-400 text-xs">
                                                    -
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => setSelectedQrInstrument(instrument)}
                                                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors flex items-center gap-1 cursor-pointer"
                                                    title="Lihat & Download QR Code"
                                                >
                                                    <span>QR Code</span>
                                                </button>
                                                <button
                                                    onClick={() => openEdit(instrument)}
                                                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors cursor-pointer"
                                                >
                                                    Edit Data
                                                </button>
                                                <Link
                                                    href={`/admin/instruments/${instrument.id}/toggle`}
                                                    method="patch"
                                                    as="button"
                                                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                                                        instrument.status === 'aktif'
                                                            ? 'bg-amber-50 text-amber-700 hover:bg-amber-100'
                                                            : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                                                    }`}
                                                >
                                                    {instrument.status === 'aktif' ? 'Nonaktifkan' : 'Aktifkan'}
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={() => setShowModal(false)}>
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
                            <div>
                                <h2 className="text-lg font-bold text-gray-900">
                                    {editing ? `Edit Alat: ${editing.name}` : 'Tambah Alat Baru'}
                                </h2>
                                <p className="text-xs text-gray-500 mt-0.5">Kelola informasi umum dan panduan simulasi detail kerja alat</p>
                            </div>
                            <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-700 text-2xl leading-none">×</button>
                        </div>

                        {/* Modal Tab Headers */}
                        <div className="flex border-b border-gray-200 bg-gray-50/70 px-6 pt-2 gap-2 text-xs font-semibold overflow-x-auto">
                            <button
                                type="button"
                                onClick={() => setActiveTab('umum')}
                                className={`pb-2.5 px-3 border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                                    activeTab === 'umum'
                                        ? 'border-blue-600 text-blue-600 font-bold'
                                        : 'border-transparent text-gray-500 hover:text-gray-800'
                                }`}
                            >
                                <span>📋</span> Informasi Pokok
                            </button>
                            <button
                                type="button"
                                onClick={() => setActiveTab('pedoman')}
                                className={`pb-2.5 px-3 border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                                    activeTab === 'pedoman'
                                        ? 'border-blue-600 text-blue-600 font-bold'
                                        : 'border-transparent text-gray-500 hover:text-gray-800'
                                }`}
                            >
                                <span>📘</span> Panduan & SOP Observer
                            </button>
                            <button
                                type="button"
                                onClick={() => setActiveTab('langkah')}
                                className={`pb-2.5 px-3 border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                                    activeTab === 'langkah'
                                        ? 'border-blue-600 text-blue-600 font-bold'
                                        : 'border-transparent text-gray-500 hover:text-gray-800'
                                }`}
                            >
                                <span>🧭</span> Alur Simulasi ({data.simulation_steps?.length || 0})
                            </button>
                            <button
                                type="button"
                                onClick={() => setActiveTab('parameter')}
                                className={`pb-2.5 px-3 border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                                    activeTab === 'parameter'
                                        ? 'border-blue-600 text-blue-600 font-bold'
                                        : 'border-transparent text-gray-500 hover:text-gray-800'
                                }`}
                            >
                                <span>📊</span> Parameter Pengukuran ({data.measurement_parameters?.length || 0})
                            </button>
                        </div>

                        <form onSubmit={submit} encType="multipart/form-data" className="px-6 py-5 space-y-4">
                            {/* TAB 1: INFORMASI UMUM */}
                            {activeTab === 'umum' && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="sm:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Nama Alat *</label>
                                        <input
                                            type="text"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                                        <select
                                            value={data.category}
                                            onChange={(e) => setData('category', e.target.value)}
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        >
                                            {categories.map((c) => (
                                                <option key={c} value={c}>{c}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                        <select
                                            value={data.status}
                                            onChange={(e) => setData('status', e.target.value)}
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        >
                                            <option value="aktif">Aktif</option>
                                            <option value="nonaktif">Nonaktif</option>
                                        </select>
                                    </div>

                                    <div className="sm:col-span-2">
                                        <div className="flex items-center justify-between mb-1">
                                            <label className="block text-sm font-medium text-gray-700">Deskripsi Singkat</label>
                                            <span className="text-[11px] text-gray-400">Tampil pada kartu informasi & katalog</span>
                                        </div>
                                        <textarea
                                            value={data.description}
                                            onChange={(e) => setData('description', e.target.value)}
                                            rows={3}
                                            placeholder="Penjelasan ringkas bentuk fisik dan karakteristik alat..."
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                        {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
                                    </div>

                                    <div className="sm:col-span-2">
                                        <div className="flex items-center justify-between mb-1">
                                            <label className="block text-sm font-medium text-gray-700">Fungsi Alat</label>
                                            <span className="text-[11px] text-gray-400">Tampil pada Fungsi Utama di Informasi & Detail Kerja</span>
                                        </div>
                                        <textarea
                                            value={data.function}
                                            onChange={(e) => setData('function', e.target.value)}
                                            rows={3}
                                            placeholder="Fungsi utama pengukuran meteorologi/klimatologi..."
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                        {errors.function && <p className="text-red-500 text-xs mt-1">{errors.function}</p>}
                                    </div>

                                    <div className="sm:col-span-2">
                                        <div className="flex items-center justify-between mb-1">
                                            <label className="block text-sm font-medium text-gray-700">Cara Kerja / Mekanisme Fisika</label>
                                            <span className="text-[11px] text-gray-400">Tampil pada Prinsip Kerja Fisika di Detail Kerja Alat</span>
                                        </div>
                                        <textarea
                                            value={data.working_principle}
                                            onChange={(e) => setData('working_principle', e.target.value)}
                                            rows={3}
                                            placeholder="Prinsip fisis atau teknis cara alat bekerja..."
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                        {errors.working_principle && <p className="text-red-500 text-xs mt-1">{errors.working_principle}</p>}
                                    </div>

                                    <div className="sm:col-span-2 bg-blue-50/60 p-3 rounded-xl border border-blue-150 text-xs text-blue-800">
                                        💡 <b>Pengaturan Titik 360° (Pitch & Yaw):</b> Sekarang dapat diatur dengan mudah langsung di menu <b>Virtual Tour</b> dengan mengarahkan dan menaruh titik pada gambar 360°.
                                    </div>

                                    {/* Upload Foto / Video Alat dengan Live Preview */}
                                    <div className="sm:col-span-2 p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <label className="block text-sm font-bold text-gray-800">Media Alat (Foto atau Video MP4)</label>
                                                <p className="text-xs text-gray-500">Pilih file foto (JPG, PNG, WebP) atau video MP4/WebM sebagai visual alat.</p>
                                            </div>
                                            {filePreview && (
                                                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-100 text-blue-700">
                                                    {previewType === 'video' ? '🎬 Video Terdeteksi' : '🖼️ Foto Terdeteksi'}
                                                </span>
                                            )}
                                        </div>

                                        <input
                                            type="file"
                                            accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
                                            onChange={handleFileChange}
                                            className="w-full text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-blue-600 file:text-white file:font-semibold hover:file:bg-blue-700 cursor-pointer"
                                        />
                                        {errors.image_path && <p className="text-red-500 text-xs mt-1">{errors.image_path}</p>}

                                        {/* Box Preview Media */}
                                        {filePreview ? (
                                            <div className="mt-2 pt-3 border-t border-slate-200">
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                                                        Preview Media Visual:
                                                    </span>
                                                    <span className="text-[11px] text-slate-400">
                                                        {data.image_path instanceof File ? '(File baru terpilih)' : '(Media saat ini tersimpan)'}
                                                    </span>
                                                </div>
                                                <div className="w-full max-w-md h-52 rounded-xl overflow-hidden bg-slate-900 border border-slate-300 shadow-sm flex items-center justify-center relative">
                                                    {previewType === 'video' ? (
                                                        <video
                                                            src={filePreview}
                                                            controls
                                                            autoPlay
                                                            muted
                                                            loop
                                                            playsInline
                                                            className="w-full h-full object-contain"
                                                        />
                                                    ) : (
                                                        <img
                                                            src={filePreview}
                                                            alt="Preview Alat"
                                                            className="w-full h-full object-contain"
                                                        />
                                                    )}
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="p-4 rounded-xl border border-dashed border-slate-300 text-center text-xs text-slate-400">
                                                Belum ada foto atau video yang diunggah untuk alat ini.
                                            </div>
                                        )}
                                    </div>

                                    {/* Upload Audio Penjelasan dengan Live Preview */}
                                    <div className="sm:col-span-2 p-4 bg-indigo-50/60 border border-indigo-200 rounded-2xl space-y-3">
                                        <div className="flex items-center justify-between gap-2">
                                            <div>
                                                <label className="block text-sm font-bold text-gray-800">Audio Penjelasan Alat (MP3 / WAV / OGG / M4A)</label>
                                                <p className="text-xs text-gray-500">Opsional: Unggah rekaman narasi audio penjelasan alat untuk diputar di popup Virtual Tour & Detail Alat.</p>
                                            </div>
                                            {audioPreview && (
                                                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-700 shrink-0">
                                                    🔊 Audio Tersedia
                                                </span>
                                            )}
                                        </div>

                                        <input
                                            type="file"
                                            accept="audio/*,.mp3,.wav,.ogg,.m4a,.aac"
                                            onChange={handleAudioChange}
                                            className="w-full text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-indigo-600 file:text-white file:font-semibold hover:file:bg-indigo-700 cursor-pointer"
                                        />
                                        {errors.audio_path && <p className="text-red-500 text-xs mt-1">{errors.audio_path}</p>}

                                        {audioPreview ? (
                                            <div className="mt-2 pt-3 border-t border-indigo-200/80 space-y-2">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-xs font-bold text-indigo-900 uppercase tracking-wider">
                                                        Preview Audio Penjelasan:
                                                    </span>
                                                    <div className="flex items-center gap-3">
                                                        <span className="text-[11px] text-indigo-500">
                                                            {data.audio_path instanceof File ? '(File baru terpilih)' : '(Audio saat ini tersimpan)'}
                                                        </span>
                                                        <button
                                                            type="button"
                                                            onClick={handleRemoveAudio}
                                                            className="text-xs font-semibold text-red-600 hover:text-red-800 underline cursor-pointer"
                                                        >
                                                            Hapus Audio
                                                        </button>
                                                    </div>
                                                </div>
                                                <audio controls src={audioPreview} className="w-full h-10" />
                                            </div>
                                        ) : (
                                            <div className="p-3 rounded-xl border border-dashed border-indigo-300 text-center text-xs text-indigo-400">
                                                Belum ada audio penjelasan yang diunggah. Anda dapat menginputkannya nanti jika file audio sudah tersedia.
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* TAB 2: PANDUAN & SOP OBSERVER */}
                            {activeTab === 'pedoman' && (
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Judul Panduan Simulasi</label>
                                        <input
                                            type="text"
                                            value={data.guide_title}
                                            onChange={(e) => setData('guide_title', e.target.value)}
                                            placeholder="Contoh: Simulasi Terpadu Sangkar Meteorologi (Stevenson Screen)"
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                        <span className="text-[11px] text-gray-400">Judul utama pada bagian panduan edukasi & simulasi di Detail Kerja Alat.</span>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Standar Baku Observer (SOP Tips)</label>
                                        <textarea
                                            value={data.observer_tips}
                                            onChange={(e) => setData('observer_tips', e.target.value)}
                                            rows={4}
                                            placeholder="Instruksi SOP dan tips penting bagi pengamat observer BMKG..."
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                        <span className="text-[11px] text-gray-400">Tampil pada kotak kuning Standar Baku Observer (SOP WMO/BMKG) di halaman Detail Kerja Alat.</span>
                                    </div>
                                </div>
                            )}

                            {/* TAB 3: ALUR SIMULASI STEP-BY-STEP */}
                            {activeTab === 'langkah' && (
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                                        <div>
                                            <h3 className="text-sm font-bold text-gray-900">Alur & Langkah Simulasi</h3>
                                            <p className="text-xs text-gray-500">Panduan langkah-langkah pengguna dalam berinteraksi dengan simulasi alat.</p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const current = Array.isArray(data.simulation_steps) ? [...data.simulation_steps] : [];
                                                current.push({
                                                    langkah: `${current.length + 1}. Langkah Baru`,
                                                    uraian: ''
                                                });
                                                setData('simulation_steps', current);
                                            }}
                                            className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                                        >
                                            <span>+</span> Tambah Langkah
                                        </button>
                                    </div>

                                    {(!data.simulation_steps || data.simulation_steps.length === 0) ? (
                                        <p className="text-xs text-gray-400 text-center py-6 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                                            Belum ada langkah simulasi. Klik "+ Tambah Langkah" untuk menampilkannya di halaman Detail Kerja Alat.
                                        </p>
                                    ) : (
                                        <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                                            {data.simulation_steps.map((step, idx) => (
                                                <div key={idx} className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl relative space-y-2">
                                                    <div className="flex items-center justify-between gap-2">
                                                        <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
                                                            Langkah {idx + 1}
                                                        </span>
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                const updated = data.simulation_steps.filter((_, i) => i !== idx);
                                                                setData('simulation_steps', updated);
                                                            }}
                                                            className="text-red-500 hover:text-red-700 text-xs font-semibold cursor-pointer"
                                                        >
                                                            Hapus
                                                        </button>
                                                    </div>

                                                    <input
                                                        type="text"
                                                        value={step.langkah || ''}
                                                        onChange={(e) => {
                                                            const updated = [...data.simulation_steps];
                                                            updated[idx] = { ...updated[idx], langkah: e.target.value };
                                                            setData('simulation_steps', updated);
                                                        }}
                                                        placeholder="Judul langkah (misal: 1. Atur Posisi Sangkar)"
                                                        className="w-full border border-gray-300 rounded-lg px-2.5 py-1.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                                                    />

                                                    <textarea
                                                        value={step.uraian || ''}
                                                        onChange={(e) => {
                                                            const updated = [...data.simulation_steps];
                                                            updated[idx] = { ...updated[idx], uraian: e.target.value };
                                                            setData('simulation_steps', updated);
                                                        }}
                                                        rows={2}
                                                        placeholder="Uraian panduan apa yang dilakukan pengguna..."
                                                        className="w-full border border-gray-300 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* TAB 4: PARAMETER PENGUKURAN */}
                            {activeTab === 'parameter' && (
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                                        <div>
                                            <h3 className="text-sm font-bold text-gray-900">Parameter Pengukuran Terkait</h3>
                                            <p className="text-xs text-gray-500">Daftar variabel cuaca/iklim yang diukur oleh alat ini.</p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const current = Array.isArray(data.measurement_parameters) ? [...data.measurement_parameters] : [];
                                                current.push({
                                                    nama: '',
                                                    satuan: '',
                                                    keterangan: ''
                                                });
                                                setData('measurement_parameters', current);
                                            }}
                                            className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                                        >
                                            <span>+</span> Tambah Parameter
                                        </button>
                                    </div>

                                    {(!data.measurement_parameters || data.measurement_parameters.length === 0) ? (
                                        <p className="text-xs text-gray-400 text-center py-6 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                                            Belum ada parameter pengukuran. Klik "+ Tambah Parameter" untuk menampilkannya di halaman Detail Kerja Alat.
                                        </p>
                                    ) : (
                                        <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                                            {data.measurement_parameters.map((param, idx) => (
                                                <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl relative space-y-2">
                                                    <div className="flex items-center justify-between gap-2">
                                                        <span className="text-xs font-bold text-slate-700">
                                                            Parameter #{idx + 1}
                                                        </span>
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                const updated = data.measurement_parameters.filter((_, i) => i !== idx);
                                                                setData('measurement_parameters', updated);
                                                            }}
                                                            className="text-red-500 hover:text-red-700 text-xs font-semibold cursor-pointer"
                                                        >
                                                            Hapus
                                                        </button>
                                                    </div>

                                                    <div className="grid grid-cols-3 gap-2">
                                                        <div className="col-span-2">
                                                            <input
                                                                type="text"
                                                                value={param.nama || ''}
                                                                onChange={(e) => {
                                                                    const updated = [...data.measurement_parameters];
                                                                    updated[idx] = { ...updated[idx], nama: e.target.value };
                                                                    setData('measurement_parameters', updated);
                                                                }}
                                                                placeholder="Nama Parameter (mis: Suhu Udara)"
                                                                className="w-full border border-gray-300 rounded-lg px-2.5 py-1.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                                                            />
                                                        </div>
                                                        <div>
                                                            <input
                                                                type="text"
                                                                value={param.satuan || ''}
                                                                onChange={(e) => {
                                                                    const updated = [...data.measurement_parameters];
                                                                    updated[idx] = { ...updated[idx], satuan: e.target.value };
                                                                    setData('measurement_parameters', updated);
                                                                }}
                                                                placeholder="Satuan (mis: °C)"
                                                                className="w-full border border-gray-300 rounded-lg px-2.5 py-1.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                                                            />
                                                        </div>
                                                    </div>

                                                    <input
                                                        type="text"
                                                        value={param.keterangan || ''}
                                                        onChange={(e) => {
                                                            const updated = [...data.measurement_parameters];
                                                            updated[idx] = { ...updated[idx], keterangan: e.target.value };
                                                            setData('measurement_parameters', updated);
                                                        }}
                                                        placeholder="Keterangan singkat pengukuran..."
                                                        className="w-full border border-gray-300 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                            <div className="flex items-center justify-end gap-3 pt-2">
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
                                    className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold disabled:opacity-50"
                                >
                                    {processing ? 'Menyimpan...' : 'Simpan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal Single QR Code Preview & Export */}
            {selectedQrInstrument && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
                    onClick={() => setSelectedQrInstrument(null)}
                >
                    <div
                        className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-slate-50">
                            <h3 className="text-sm font-bold text-gray-800">QR Code Alat</h3>
                            <button
                                type="button"
                                onClick={() => setSelectedQrInstrument(null)}
                                className="text-gray-400 hover:text-gray-600 text-xl font-bold cursor-pointer"
                            >
                                ×
                            </button>
                        </div>
                        <div className="p-4">
                            <InstrumentQrCard instrument={selectedQrInstrument} />
                        </div>
                    </div>
                </div>
            )}

            {/* Modal Batch QR Code Export & Print */}
            <BatchQrModal
                isOpen={showBatchQr}
                onClose={() => setShowBatchQr(false)}
                instruments={instruments}
            />
        </AdminLayout>
    );
}
