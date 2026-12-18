import AdminLayout from '@/Layouts/AdminLayout';
import { Head, router, useForm } from '@inertiajs/react';
import React, { useState } from 'react';

const URL_OPTIONS = [
    { label: 'Beranda (/)', value: '/' },
    { label: 'Virtual Tour 360° (/virtual-tour)', value: '/virtual-tour' },
    { label: 'Informasi Alat (/informasi-alat)', value: '/informasi-alat' },
    { label: 'Simulasi & Detail Kerja Alat (/detail-kerja-alat)', value: '/detail-kerja-alat' },
    { label: 'Section: Cuaca Terkini (/#cuaca)', value: '/#cuaca' },
    { label: 'Section: Tentang Kami (/#tentang)', value: '/#tentang' },
    { label: 'Section: Fitur Unggulan (/#fitur)', value: '/#fitur' },
    { label: 'Section: Katalog Alat (/#alat)', value: '/#alat' },
    { label: 'Section: FAQ & Bantuan (/#faq)', value: '/#faq' },
    { label: 'Portal Admin (/login)', value: '/login' },
];

function UrlSelectInput({ value, onChange, placeholder = 'Pilih rute atau ketik URL kustom...' }) {
    const isPredefined = URL_OPTIONS.some(opt => opt.value === value);
    const [isCustom, setIsCustom] = useState(!isPredefined && Boolean(value));

    const handleSelectChange = (e) => {
        const val = e.target.value;
        if (val === '__custom__') {
            setIsCustom(true);
        } else {
            setIsCustom(false);
            onChange(val);
        }
    };

    return (
        <div className="space-y-1.5">
            <div className="relative">
                <select
                    value={isCustom ? '__custom__' : (value || '/')}
                    onChange={handleSelectChange}
                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500 font-medium text-gray-700 appearance-none pr-8 cursor-pointer"
                >
                    <optgroup label="Rute Halaman & Bagian Website">
                        {URL_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </optgroup>
                    <optgroup label="Lainnya">
                        <option value="__custom__">✏️ URL / Tautan Kustom (Ketik Manual)...</option>
                    </optgroup>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-gray-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </div>

            {isCustom && (
                <div className="flex items-center gap-1.5">
                    <input
                        type="text"
                        value={value ?? ''}
                        onChange={(e) => onChange(e.target.value)}
                        placeholder={placeholder}
                        className="w-full border border-blue-300 rounded-xl px-3 py-1.5 text-xs bg-blue-50/30 focus:ring-2 focus:ring-blue-500 text-gray-800"
                        autoFocus
                    />
                    <button
                        type="button"
                        onClick={() => {
                            setIsCustom(false);
                            onChange('/');
                        }}
                        className="text-[11px] text-gray-500 hover:text-red-600 px-2 py-1.5 border border-gray-200 rounded-lg whitespace-nowrap bg-gray-50"
                        title="Batal custom"
                    >
                        Pilih Preset
                    </button>
                </div>
            )}
        </div>
    );
}

export default function PageContent({ contents = {}, features: initialFeatures = [], faqs: initialFaqs = [] }) {
    const defaultNavLinks = [
        { label: 'Beranda', url: '/' },
        { label: 'Virtual Tour 360°', url: '/virtual-tour' },
        { label: 'Informasi Alat', url: '/informasi-alat' },
        { label: 'Simulasi Kerja Alat', url: '/detail-kerja-alat' },
        { label: 'Cuaca Terkini', url: '/#cuaca' },
        { label: 'Tentang Taman Alat', url: '/#tentang' },
        { label: 'FAQ & Bantuan', url: '/#faq' },
        { label: 'Portal Akses Admin', url: '/login' },
    ];

    const deduplicateLinks = (links) => {
        const result = [];
        const seen = new Set();
        for (const item of links) {
            if (!item || !item.url) continue;
            const norm = item.url.trim().toLowerCase().replace(/\/+$/, '') || '/';
            if (!seen.has(norm)) {
                seen.add(norm);
                result.push(item);
            }
        }
        return result;
    };

    const parseJsonSafe = (data, fallback) => {
        try {
            if (!data) return fallback;
            const parsed = typeof data === 'string' ? JSON.parse(data) : data;
            return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
        } catch {
            return fallback;
        }
    };

    const [contentsState, setContentsState] = useState(contents);
    const [features, setFeatures] = useState(initialFeatures.length > 0 ? initialFeatures : [
        { id: 1, title: '', desc: '' },
        { id: 2, title: '', desc: '' },
        { id: 3, title: '', desc: '' },
        { id: 4, title: '', desc: '' },
    ]);
    const [faqs, setFaqs] = useState(initialFaqs.length > 0 ? initialFaqs : [
        { id: 1, q: '', a: '' },
        { id: 2, q: '', a: '' },
        { id: 3, q: '', a: '' },
    ]);

    const [navLinks, setNavLinks] = useState(() => {
        const loaded = parseJsonSafe(contents.footer_nav_links, defaultNavLinks);
        return deduplicateLinks(loaded);
    });

    const [aboutImageFile, setAboutImageFile] = useState(null);
    const [aboutImagePreview, setAboutImagePreview] = useState(contents.about_image_url || '/images/automatic_weather_station.jpg');
    const [processing, setProcessing] = useState(false);

    const updateContent = (key, val) => {
        setContentsState(prev => ({ ...prev, [key]: val }));
    };

    // Features manipulation
    const handleFeatureChange = (index, field, value) => {
        const next = [...features];
        next[index][field] = value;
        setFeatures(next);
    };

    const addFeature = () => {
        setFeatures([...features, { id: Date.now(), title: '', desc: '' }]);
    };

    const removeFeature = (index) => {
        setFeatures(features.filter((_, idx) => idx !== index));
    };

    // FAQs manipulation
    const handleFaqChange = (index, field, value) => {
        const next = [...faqs];
        next[index][field] = value;
        setFaqs(next);
    };

    const addFaq = () => {
        setFaqs([...faqs, { id: Date.now(), q: '', a: '' }]);
    };

    const removeFaq = (index) => {
        setFaqs(faqs.filter((_, idx) => idx !== index));
    };

    // Nav & Service Links manipulation
    const handleNavLinkChange = (index, field, value) => {
        const next = [...navLinks];
        next[index][field] = value;
        setNavLinks(next);
    };

    const addNavLink = () => {
        setNavLinks([...navLinks, { label: '', url: '' }]);
    };

    const removeNavLink = (index) => {
        setNavLinks(navLinks.filter((_, idx) => idx !== index));
    };

    // Image file selection & instant preview
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setAboutImageFile(file);
            setAboutImagePreview(URL.createObjectURL(file));
        }
    };

    // Submit all data
    const handleSubmit = (e) => {
        e.preventDefault();
        setProcessing(true);

        const cleanNavLinks = deduplicateLinks(navLinks);

        const formData = {
            contents: {
                ...contentsState,
                footer_nav_links: JSON.stringify(cleanNavLinks),
            },
            features: features,
            faqs: faqs,
        };

        if (aboutImageFile) {
            formData.about_image = aboutImageFile;
        }

        router.post('/admin/content', formData, {
            forceFormData: true,
            onFinish: () => setProcessing(false),
        });
    };

    return (
        <AdminLayout>
            <Head title="Konten Halaman" />

            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Manajemen Konten Halaman Beranda</h1>
                    <p className="text-gray-500 text-sm mt-1">Kelola teks hero, card teaser 360, foto tentang kami, fitur unggulan, dan FAQ secara fleksibel.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8 pb-16">
                
                {/* 1. HERO SECTION */}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">
                    <div className="flex items-center gap-2.5 mb-2">
                        <span className="text-xl">🌟</span>
                        <h2 className="text-lg font-bold text-gray-900">Hero Section (Bagian Paling Atas)</h2>
                    </div>
                    <p className="text-xs text-gray-500 mb-6">Teks pembuka dan tombol navigasi utama yang pertama kali dilihat pengunjung.</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">Label Pembuka</label>
                            <input
                                type="text"
                                value={contentsState.hero_label ?? ''}
                                onChange={(e) => updateContent('hero_label', e.target.value)}
                                className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                                placeholder="Contoh: Mengenal Cuaca Lebih Dekat dengan"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">Judul Utama (Highlight)</label>
                            <input
                                type="text"
                                value={contentsState.hero_title ?? ''}
                                onChange={(e) => updateContent('hero_title', e.target.value)}
                                className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                                placeholder="Contoh: Taman Alat BMKG"
                            />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">Deskripsi Singkat</label>
                            <textarea
                                value={contentsState.hero_subtitle ?? ''}
                                onChange={(e) => updateContent('hero_subtitle', e.target.value)}
                                rows={2}
                                className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        {/* Tombol 1 */}
                        <div className="p-4 rounded-xl border border-blue-100 bg-blue-50/30 space-y-3">
                            <span className="text-xs font-bold text-blue-800 uppercase tracking-wide flex items-center gap-1.5">
                                <span>🔘</span> Tombol Utama (Tombol 1)
                            </span>
                            <div>
                                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Teks Tombol 1</label>
                                <input
                                    type="text"
                                    value={contentsState.hero_cta_explore ?? ''}
                                    onChange={(e) => updateContent('hero_cta_explore', e.target.value)}
                                    placeholder="Mulai Eksplorasi 360°"
                                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Pilih URL Tujuan Tombol 1</label>
                                <UrlSelectInput
                                    value={contentsState.hero_cta_explore_url ?? '/virtual-tour'}
                                    onChange={(val) => updateContent('hero_cta_explore_url', val)}
                                    placeholder="Ketik URL tujuan..."
                                />
                            </div>
                        </div>

                        {/* Tombol 2 */}
                        <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/70 space-y-3">
                            <span className="text-xs font-bold text-gray-700 uppercase tracking-wide flex items-center gap-1.5">
                                <span>🔘</span> Tombol Sekunder (Tombol 2)
                            </span>
                            <div>
                                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Teks Tombol 2</label>
                                <input
                                    type="text"
                                    value={contentsState.hero_cta_about ?? ''}
                                    onChange={(e) => updateContent('hero_cta_about', e.target.value)}
                                    placeholder="Pelajari Lebih Lanjut"
                                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Pilih URL Tujuan Tombol 2</label>
                                <UrlSelectInput
                                    value={contentsState.hero_cta_about_url ?? '/#tentang'}
                                    onChange={(val) => updateContent('hero_cta_about_url', val)}
                                    placeholder="Ketik URL tujuan..."
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. CARD TEASER VIRTUAL TOUR 360 */}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">
                    <div className="flex items-center gap-2.5 mb-2">
                        <span className="text-xl">👓</span>
                        <h2 className="text-lg font-bold text-gray-900">Card Teaser: Jelajahi Taman Alat Secara Langsung (360°)</h2>
                    </div>
                    <p className="text-xs text-gray-500 mb-6">Konten pada banner pratinjau panorama 360° interaktif di bawah hero.</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="sm:col-span-2">
                            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">Badge Atas</label>
                            <input
                                type="text"
                                value={contentsState.teaser_badge ?? ''}
                                onChange={(e) => updateContent('teaser_badge', e.target.value)}
                                className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                                placeholder="PENGALAMAN VIRTUAL IMERSIF"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">Teks Tombol CTA</label>
                            <input
                                type="text"
                                value={contentsState.teaser_button ?? ''}
                                onChange={(e) => updateContent('teaser_button', e.target.value)}
                                className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                                placeholder="Buka Virtual Tour Penuh"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">Pilih URL Tombol CTA</label>
                            <UrlSelectInput
                                value={contentsState.teaser_button_url ?? '/virtual-tour'}
                                onChange={(val) => updateContent('teaser_button_url', val)}
                                placeholder="Ketik URL tujuan..."
                            />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">Judul Card</label>
                            <input
                                type="text"
                                value={contentsState.teaser_title ?? ''}
                                onChange={(e) => updateContent('teaser_title', e.target.value)}
                                className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                                placeholder="Jelajahi Taman Alat Secara Langsung (360°)"
                            />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">Deskripsi Card</label>
                            <textarea
                                value={contentsState.teaser_desc ?? ''}
                                onChange={(e) => updateContent('teaser_desc', e.target.value)}
                                rows={2}
                                className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>
                </div>

                {/* 3. TENTANG KAMI DENGAN UPLOAD FOTO & PREVIEW REALTIME */}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">
                    <div className="flex items-center gap-2.5 mb-2">
                        <span className="text-xl">🏛️</span>
                        <h2 className="text-lg font-bold text-gray-900">Tentang Taman Alat BMKG & Foto Stasiun</h2>
                    </div>
                    <p className="text-xs text-gray-500 mb-6">Kelola profil stasiun, upload foto asli stasiun, dan teks akreditasi WMO.</p>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Left: Upload Photo & Preview */}
                        <div className="lg:col-span-5 flex flex-col gap-3">
                            <label className="block text-xs font-semibold text-gray-700 uppercase">Foto Stasiun / Taman Alat</label>
                            <div className="relative aspect-[16/11] rounded-2xl overflow-hidden border-2 border-dashed border-gray-300 bg-slate-900 group flex items-center justify-center shadow-inner">
                                {aboutImagePreview ? (
                                    <img
                                        src={aboutImagePreview}
                                        alt="Preview Foto Tentang Kami"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                ) : (
                                    <span className="text-gray-400 text-xs">Belum ada foto</span>
                                )}
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                                    <span className="text-white text-xs font-semibold bg-black/60 px-3 py-1.5 rounded-lg backdrop-blur-xs">
                                        Klik pilih file di bawah untuk mengganti
                                    </span>
                                </div>
                            </div>

                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="text-xs text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-blue-50 file:text-blue-700 file:font-semibold hover:file:bg-blue-100 cursor-pointer"
                            />
                            <p className="text-[11px] text-gray-400">Pilih file gambar baru untuk mengganti foto saat ini. Format JPG, PNG, atau WebP.</p>
                        </div>

                        {/* Right: Text Fields */}
                        <div className="lg:col-span-7 space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Judul Section</label>
                                <input
                                    type="text"
                                    value={contentsState.about_title ?? ''}
                                    onChange={(e) => updateContent('about_title', e.target.value)}
                                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Sub Judul / Tagline</label>
                                <input
                                    type="text"
                                    value={contentsState.about_heading ?? ''}
                                    onChange={(e) => updateContent('about_heading', e.target.value)}
                                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Teks Badge Akreditasi / WMO</label>
                                <input
                                    type="text"
                                    value={contentsState.about_badge_wmo ?? ''}
                                    onChange={(e) => updateContent('about_badge_wmo', e.target.value)}
                                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Paragraf 1</label>
                                <textarea
                                    value={contentsState.about_text1 ?? ''}
                                    onChange={(e) => updateContent('about_text1', e.target.value)}
                                    rows={3}
                                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Paragraf 2</label>
                                <textarea
                                    value={contentsState.about_text2 ?? ''}
                                    onChange={(e) => updateContent('about_text2', e.target.value)}
                                    rows={3}
                                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 4. FITUR UNGGULAN (DAPAT DITAMBAH / DIHAPUS FLEKSIBEL) */}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                        <div className="flex items-center gap-2.5">
                            <span className="text-xl">💡</span>
                            <h2 className="text-lg font-bold text-gray-900">Fitur Unggulan Platform (Fleksibel)</h2>
                        </div>
                        <button
                            type="button"
                            onClick={addFeature}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 transition-colors shadow-2xs"
                        >
                            <span>+ Tambah Kartu Fitur</span>
                        </button>
                    </div>
                    <p className="text-xs text-gray-500 mb-6">Tambah atau kurangi kartu fitur keunggulan platform sesuai kebutuhan Anda.</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {features.map((feat, idx) => (
                            <div key={feat.id || idx} className="p-5 rounded-2xl border border-gray-200 bg-gray-50/70 relative group">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-xs font-bold bg-blue-600 text-white px-2.5 py-0.5 rounded-full">
                                        Kartu #{idx + 1}
                                    </span>
                                    {features.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => removeFeature(idx)}
                                            className="text-xs text-red-600 hover:text-red-700 font-semibold hover:bg-red-50 px-2 py-1 rounded-lg transition-colors"
                                        >
                                            Hapus Kartu
                                        </button>
                                    )}
                                </div>
                                <div className="space-y-3">
                                    <div>
                                        <label className="block text-[11px] font-semibold text-gray-600 uppercase mb-1">Judul Fitur</label>
                                        <input
                                            type="text"
                                            value={feat.title}
                                            onChange={(e) => handleFeatureChange(idx, 'title', e.target.value)}
                                            placeholder="Nama Fitur"
                                            className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[11px] font-semibold text-gray-600 uppercase mb-1">Deskripsi Fitur</label>
                                        <textarea
                                            value={feat.desc}
                                            onChange={(e) => handleFeatureChange(idx, 'desc', e.target.value)}
                                            rows={2}
                                            placeholder="Penjelasan singkat fitur..."
                                            className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 5. FAQ (DAPAT DITAMBAH / DIHAPUS FLEKSIBEL) */}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                        <div className="flex items-center gap-2.5">
                            <span className="text-xl">❓</span>
                            <h2 className="text-lg font-bold text-gray-900">FAQ (Pertanyaan yang Sering Diajukan)</h2>
                        </div>
                        <button
                            type="button"
                            onClick={addFaq}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 transition-colors shadow-2xs"
                        >
                            <span>+ Tambah Tanya Jawab</span>
                        </button>
                    </div>
                    <p className="text-xs text-gray-500 mb-6">Tambah, edit, atau hapus pertanyaan dan jawaban accordion di landing page.</p>

                    <div className="space-y-4">
                        {faqs.map((faq, idx) => (
                            <div key={faq.id || idx} className="p-5 rounded-2xl border border-gray-200 bg-gray-50/70 relative">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-xs font-bold bg-indigo-600 text-white px-2.5 py-0.5 rounded-full">
                                        Tanya Jawab #{idx + 1}
                                    </span>
                                    {faqs.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => removeFaq(idx)}
                                            className="text-xs text-red-600 hover:text-red-700 font-semibold hover:bg-red-50 px-2 py-1 rounded-lg transition-colors"
                                        >
                                            Hapus FAQ
                                        </button>
                                    )}
                                </div>
                                <div className="space-y-3">
                                    <div>
                                        <label className="block text-[11px] font-semibold text-gray-600 uppercase mb-1">Pertanyaan</label>
                                        <input
                                            type="text"
                                            value={faq.q}
                                            onChange={(e) => handleFaqChange(idx, 'q', e.target.value)}
                                            placeholder="Tulis pertanyaan..."
                                            className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[11px] font-semibold text-gray-600 uppercase mb-1">Jawaban</label>
                                        <textarea
                                            value={faq.a}
                                            onChange={(e) => handleFaqChange(idx, 'a', e.target.value)}
                                            rows={2}
                                            placeholder="Tulis jawaban lengkap..."
                                            className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 6. FOOTER SECTION */}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8 space-y-8">
                    <div>
                        <div className="flex items-center gap-2.5 mb-2">
                            <span className="text-xl">📍</span>
                            <h2 className="text-lg font-bold text-gray-900">Informasi Kontak & Footer</h2>
                        </div>
                        <p className="text-xs text-gray-500">
                            Kelola tampilan footer 4 kolom: Identitas & Media Sosial, Menu Navigasi, Layanan Utama, dan Kontak Resmi Instansi.
                        </p>
                    </div>

                    {/* Kolom 1: Identitas Instansi & Media Sosial */}
                    <div className="p-5 rounded-2xl border border-blue-100 bg-blue-50/40 space-y-4">
                        <div className="flex items-center gap-2 border-b border-blue-100 pb-3">
                            <span className="w-6 h-6 rounded-lg bg-blue-600 text-white text-xs font-bold flex items-center justify-center">1</span>
                            <h3 className="text-sm font-bold text-gray-900">Kolom 1: Identitas Instansi & Media Sosial</h3>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                                    Nama Header Baris 1 (Teks Hitam)
                                </label>
                                <input
                                    type="text"
                                    value={contentsState.footer_station_name ?? 'STASIUN METEOROLOGI'}
                                    onChange={(e) => updateContent('footer_station_name', e.target.value)}
                                    placeholder="STASIUN METEOROLOGI"
                                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                                    Nama Header Baris 2 (Teks Biru)
                                </label>
                                <input
                                    type="text"
                                    value={contentsState.footer_station_subname ?? 'KELAS I JUANDA SIDOARJO'}
                                    onChange={(e) => updateContent('footer_station_subname', e.target.value)}
                                    placeholder="KELAS I JUANDA SIDOARJO"
                                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                                    Deskripsi Singkat Instansi
                                </label>
                                <textarea
                                    value={contentsState.footer_description ?? contentsState.footer_tagline ?? 'Unit Pelaksana Teknis Badan Meteorologi, Klimatologi, dan Geofisika yang menyediakan informasi cuaca penerbangan dan publik secara akurat and real-time untuk wilayah Jawa Timur.'}
                                    onChange={(e) => {
                                        updateContent('footer_description', e.target.value);
                                        updateContent('footer_tagline', e.target.value);
                                    }}
                                    rows={3}
                                    placeholder="Unit Pelaksana Teknis Badan Meteorologi..."
                                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                                    Link Akun Instagram
                                </label>
                                <input
                                    type="url"
                                    value={contentsState.footer_instagram_url ?? 'https://www.instagram.com/infobmkgjuanda/'}
                                    onChange={(e) => updateContent('footer_instagram_url', e.target.value)}
                                    placeholder="https://www.instagram.com/infobmkgjuanda/"
                                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                                    Link Akun Twitter / X
                                </label>
                                <input
                                    type="url"
                                    value={contentsState.footer_twitter_url ?? 'https://twitter.com/infobmkgjuanda'}
                                    onChange={(e) => updateContent('footer_twitter_url', e.target.value)}
                                    placeholder="https://twitter.com/infobmkgjuanda"
                                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                                    Link Akun Facebook
                                </label>
                                <input
                                    type="url"
                                    value={contentsState.footer_facebook_url ?? 'https://www.facebook.com/infobmkgjuanda'}
                                    onChange={(e) => updateContent('footer_facebook_url', e.target.value)}
                                    placeholder="https://www.facebook.com/infobmkgjuanda"
                                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Kolom 2: Navigasi & Layanan Utama (Gabungan) */}
                    <div className="p-5 rounded-2xl border border-gray-200 bg-gray-50/70 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-3">
                            <div className="flex items-center gap-2">
                                <span className="w-6 h-6 rounded-lg bg-blue-600 text-white text-xs font-bold flex items-center justify-center">2</span>
                                <div>
                                    <h3 className="text-sm font-bold text-gray-900">Kolom 2: Navigasi & Layanan Utama (Gabungan)</h3>
                                    <p className="text-[11px] text-gray-500">Seluruh tautan halaman website disatukan. Jika ada URL yang sama, sistem otomatis hanya menampilkan salah satu.</p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={addNavLink}
                                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition-colors"
                            >
                                + Tambah Tautan
                            </button>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                                Judul Kolom
                            </label>
                            <input
                                type="text"
                                value={contentsState.footer_nav_title ?? 'NAVIGASI & LAYANAN'}
                                onChange={(e) => updateContent('footer_nav_title', e.target.value)}
                                placeholder="NAVIGASI & LAYANAN"
                                className="w-full max-w-sm border border-gray-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div className="space-y-2.5">
                            <label className="block text-xs font-semibold text-gray-700 uppercase">
                                Daftar Tautan Halaman & Layanan (Teks Label & Pilihan URL)
                            </label>
                            {navLinks.map((item, idx) => {
                                const isDuplicate = navLinks.findIndex(l => l.url && item.url && l.url.trim().toLowerCase() === item.url.trim().toLowerCase()) < idx;
                                return (
                                    <div key={idx} className={`p-3 rounded-xl border space-y-2 ${isDuplicate ? 'bg-amber-50/60 border-amber-300' : 'bg-white border-gray-200'}`}>
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-xs font-bold text-gray-500 flex items-center gap-1.5">
                                                <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 text-[10px] flex items-center justify-center font-extrabold">{idx + 1}</span>
                                                Tautan Navigasi #{idx + 1}
                                            </span>
                                            {isDuplicate && (
                                                <span className="text-[10px] font-semibold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md whitespace-nowrap">
                                                    URL Duplikat (disembunyikan otomatis)
                                                </span>
                                            )}
                                            {navLinks.length > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={() => removeNavLink(idx)}
                                                    className="text-red-500 hover:text-red-700 text-xs font-semibold px-2 py-0.5 rounded hover:bg-red-50 transition-colors flex items-center gap-1 cursor-pointer"
                                                    title="Hapus tautan ini"
                                                >
                                                    <span>✕</span> Hapus
                                                </button>
                                            )}
                                        </div>
                                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-start">
                                            <div className="sm:col-span-5">
                                                <label className="block text-[11px] font-medium text-gray-500 mb-0.5">Label Menu</label>
                                                <input
                                                    type="text"
                                                    value={item.label}
                                                    onChange={(e) => handleNavLinkChange(idx, 'label', e.target.value)}
                                                    placeholder="Label (contoh: Beranda)"
                                                    className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 bg-white"
                                                />
                                            </div>
                                            <div className="sm:col-span-7">
                                                <label className="block text-[11px] font-medium text-gray-500 mb-0.5">URL Tujuan</label>
                                                <UrlSelectInput
                                                    value={item.url}
                                                    onChange={(val) => handleNavLinkChange(idx, 'url', val)}
                                                    placeholder="Pilih rute atau ketik URL kustom..."
                                                />
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Kolom 3: Kontak Resmi Instansi */}
                    <div className="p-5 rounded-2xl border border-green-100 bg-green-50/30 space-y-4">
                        <div className="flex items-center gap-2 border-b border-green-100 pb-3">
                            <span className="w-6 h-6 rounded-lg bg-green-600 text-white text-xs font-bold flex items-center justify-center">3</span>
                            <h3 className="text-sm font-bold text-gray-900">Kolom 3: Kontak Resmi Instansi</h3>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="sm:col-span-2">
                                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                                    Judul Kolom Kontak
                                </label>
                                <input
                                    type="text"
                                    value={contentsState.footer_contact_title ?? 'KONTAK INSTANSI'}
                                    onChange={(e) => updateContent('footer_contact_title', e.target.value)}
                                    placeholder="KONTAK INSTANSI"
                                    className="w-full max-w-sm border border-gray-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                                    Alamat Lengkap Kantor
                                </label>
                                <textarea
                                    value={contentsState.footer_address ?? 'Jl. Raya Bandara Juanda, Kec. Sedati, Kabupaten Sidoarjo, Jawa Timur, Kode Pos 61253'}
                                    onChange={(e) => updateContent('footer_address', e.target.value)}
                                    rows={3}
                                    placeholder="Jl. Raya Bandara Juanda, Kec. Sedati, Kabupaten Sidoarjo, Jawa Timur, Kode Pos 61253"
                                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                                    Link Google Maps (Saat Alamat Diklik)
                                </label>
                                <input
                                    type="text"
                                    value={contentsState.footer_map_url ?? 'https://www.google.com/maps/search/?api=1&query=Stasiun+Meteorologi+Kelas+I+Juanda+Sidoarjo'}
                                    onChange={(e) => updateContent('footer_map_url', e.target.value)}
                                    placeholder="https://www.google.com/maps/..."
                                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                                    Nomor Telepon Kantor (Telp:)
                                </label>
                                <input
                                    type="text"
                                    value={contentsState.footer_phone ?? '(031) 8667540'}
                                    onChange={(e) => updateContent('footer_phone', e.target.value)}
                                    placeholder="(031) 8667540"
                                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                                    Nomor Telepon Darurat / 24 Jam (Telp (24 Jam):)
                                </label>
                                <input
                                    type="text"
                                    value={contentsState.footer_phone_24h ?? '(031) 8668989'}
                                    onChange={(e) => updateContent('footer_phone_24h', e.target.value)}
                                    placeholder="(031) 8668989"
                                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                                    Email Resmi Instansi (Email:)
                                </label>
                                <input
                                    type="email"
                                    value={contentsState.footer_email ?? 'stamet.juanda@bmkg.go.id'}
                                    onChange={(e) => updateContent('footer_email', e.target.value)}
                                    placeholder="stamet.juanda@bmkg.go.id"
                                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Live Preview Footer */}
                    <div className="pt-4 border-t border-gray-100">
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
                                <span>👁️</span> Pratinjau Tampilan Footer
                            </span>
                            <span className="text-[11px] text-gray-400">Live preview realtime (3 Kolom Seimbang)</span>
                        </div>
                        <div className="rounded-2xl border border-gray-200 overflow-hidden shadow-xs bg-white p-6 sm:p-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 text-xs text-gray-600">
                                {/* Preview Kolom 1 (5 Kolom) */}
                                <div className="lg:col-span-5">
                                    <div className="flex items-center gap-2 mb-3">
                                        <img src="/images/logo-bmkg.png" alt="BMKG" className="h-9 w-auto" />
                                        <div className="leading-tight">
                                            <div className="font-black text-gray-900 text-xs uppercase">{contentsState.footer_station_name || 'STASIUN METEOROLOGI'}</div>
                                            <div className="font-black text-[#0284c7] text-[11px] uppercase">{contentsState.footer_station_subname || 'KELAS I JUANDA SIDOARJO'}</div>
                                        </div>
                                    </div>
                                    <p className="text-[11px] text-gray-500 leading-relaxed mb-3">
                                        {contentsState.footer_description || contentsState.footer_tagline || 'Unit Pelaksana Teknis BMKG...'}
                                    </p>
                                    <div className="flex items-center gap-2 text-gray-400">
                                        <span className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-[10px]">📷</span>
                                        <span className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-[10px]">🐦</span>
                                        <span className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-[10px]">f</span>
                                    </div>
                                </div>

                                {/* Preview Kolom 2: Navigasi & Layanan (3 Kolom) */}
                                <div className="lg:col-span-3">
                                    <div className="border-b border-gray-200 pb-1.5 mb-2 font-bold text-gray-900 uppercase tracking-wider text-[11px]">
                                        {contentsState.footer_nav_title || 'NAVIGASI & LAYANAN'}
                                    </div>
                                    <ul className="space-y-1.5 text-gray-600 text-[11px]">
                                        {deduplicateLinks(navLinks).map((item, i) => (
                                            <li key={i}>{item.label || `Menu ${i + 1}`}</li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Preview Kolom 3: Kontak Instansi (4 Kolom) */}
                                <div className="lg:col-span-4">
                                    <div className="border-b border-gray-200 pb-1.5 mb-2 font-bold text-gray-900 uppercase tracking-wider text-[11px]">
                                        {contentsState.footer_contact_title || 'KONTAK INSTANSI'}
                                    </div>
                                    <p className="text-gray-600 text-[11px] leading-relaxed mb-2">
                                        {contentsState.footer_address || 'Jl. Raya Bandara Juanda...'}
                                    </p>
                                    <div className="space-y-1 text-[11px]">
                                        <p><span className="text-[#0284c7] font-bold">Telp:</span> {contentsState.footer_phone || '(031) 8667540'}</p>
                                        <p><span className="text-[#0284c7] font-bold">Telp (24 Jam):</span> {contentsState.footer_phone_24h || '(031) 8668989'}</p>
                                        <p><span className="text-[#0284c7] font-bold">Email:</span> {contentsState.footer_email || 'stamet.juanda@bmkg.go.id'}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Floating Save Bar */}
                <div className="sticky bottom-6 z-40 bg-gray-900/90 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-white/10 flex items-center justify-between max-w-4xl mx-auto">
                    <p className="text-xs text-gray-300 hidden sm:block">
                        Pastikan seluruh perubahan konten sudah sesuai sebelum disimpan.
                    </p>
                    <button
                        type="submit"
                        disabled={processing}
                        className="px-7 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-500/30 transition-all hover:scale-102 disabled:opacity-50 flex items-center gap-2 ml-auto"
                    >
                        <span>💾</span>
                        <span>{processing ? 'Menyimpan Perubahan...' : 'Simpan Seluruh Konten'}</span>
                    </button>
                </div>
            </form>
        </AdminLayout>
    );
}
