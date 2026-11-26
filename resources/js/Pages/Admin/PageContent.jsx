import AdminLayout from '@/Layouts/AdminLayout';
import { Head, router, useForm } from '@inertiajs/react';
import React, { useState } from 'react';

export default function PageContent({ contents = {}, features: initialFeatures = [], faqs: initialFaqs = [] }) {
    const [contentsState, setContentsState] = useState(contents);
    const [features, setFeatures] = useState(initialFeatures.length > 0 ? initialFeatures : [
        { id: 1, title: '', desc: '' },
        { id: 2, title: '', desc: '' },
        { id: 3, title: '', desc: '' },
    ]);
    const [faqs, setFaqs] = useState(initialFaqs.length > 0 ? initialFaqs : [
        { id: 1, q: '', a: '' },
        { id: 2, q: '', a: '' },
        { id: 3, q: '', a: '' },
    ]);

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

        const formData = {
            contents: contentsState,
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
                        <div>
                            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">Teks Tombol 1 (Jelajahi)</label>
                            <input
                                type="text"
                                value={contentsState.hero_cta_explore ?? ''}
                                onChange={(e) => updateContent('hero_cta_explore', e.target.value)}
                                className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">Teks Tombol 2 (Katalog Alat)</label>
                            <input
                                type="text"
                                value={contentsState.hero_cta_about ?? ''}
                                onChange={(e) => updateContent('hero_cta_about', e.target.value)}
                                className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                            />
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
                        <div>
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
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">
                    <div className="flex items-center gap-2.5 mb-2">
                        <span className="text-xl">📍</span>
                        <h2 className="text-lg font-bold text-gray-900">Informasi Kontak & Footer</h2>
                    </div>
                    <p className="text-xs text-gray-500 mb-6">Tagline, alamat kantor BMKG, tautan Google Maps, email, dan telepon.</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="sm:col-span-2">
                            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">Tagline Footer</label>
                            <textarea
                                value={contentsState.footer_tagline ?? ''}
                                onChange={(e) => updateContent('footer_tagline', e.target.value)}
                                rows={2}
                                className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">Alamat Lengkap</label>
                            <textarea
                                value={contentsState.footer_address ?? ''}
                                onChange={(e) => updateContent('footer_address', e.target.value)}
                                rows={2}
                                className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">Link Google Maps</label>
                            <input
                                type="text"
                                value={contentsState.footer_map_url ?? ''}
                                onChange={(e) => updateContent('footer_map_url', e.target.value)}
                                className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">Email Kontak</label>
                            <input
                                type="email"
                                value={contentsState.footer_email ?? ''}
                                onChange={(e) => updateContent('footer_email', e.target.value)}
                                className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">Nomor Telepon</label>
                            <input
                                type="text"
                                value={contentsState.footer_phone ?? ''}
                                onChange={(e) => updateContent('footer_phone', e.target.value)}
                                className="w-full border border-gray-300 rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                            />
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
