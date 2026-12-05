import { Head, Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Pannellum } from 'pannellum-react';
import InstrumentCarousel from '@/Components/InstrumentCarousel';
import Navbar from '@/Components/Navbar';
import Footer from '@/Components/Footer';

export default function Welcome({ contents = {}, instruments = [] }) {
    const c = (key, fallback) => contents[key] ?? fallback;

    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // FAQ Accordion State
    const [openFaq, setOpenFaq] = useState(null);

    const toggleFaq = (index) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    useEffect(() => {
        axios.get('/api/weather')
            .then(response => {
                setWeather(response.data);
                setLoading(false);
            })
            .catch(err => {
                setError('Gagal memuat data cuaca.');
                setLoading(false);
            });
    }, []);

    // Dynamic Features from CMS or defaults
    const featureList = (() => {
        const list = [];
        let i = 1;
        while (contents[`feature_${i}_title`] !== undefined || contents[`feature_${i}_desc`] !== undefined) {
            const title = contents[`feature_${i}_title`];
            const desc = contents[`feature_${i}_desc`];
            if (title || desc) {
                list.push({ title: title || '', desc: desc || '' });
            }
            i++;
        }
        if (list.length > 0) return list;
        return [
            {
                title: 'Virtual Tour 360°',
                desc: 'Jelajahi seluruh panorama taman alat interaktif seolah berkunjung langsung ke stasiun BMKG.'
            },
            {
                title: 'Simulasi & Cara Kerja',
                desc: 'Pelajari mekanisme pengukuran cuaca, sensor atmosfer, dan simulasi fisik interaktif.'
            },
            {
                title: 'Cuaca Real-Time',
                desc: 'Akses data observasi suhu, kelembapan, curah hujan, dan angin terkini dari Stasiun BMKG.'
            },
            {
                title: 'Panduan Audio Edukatif',
                desc: 'Dengarkan penjelasan suara yang ramah untuk kemudahan belajar siswa, mahasiswa, dan publik.'
            }
        ];
    })();

    const featureIcons = ['🌐', '🔬', '🌦️', '🎧', '⚡', '📊', '📡', '🌱'];
    const featureBgColors = ['bg-blue-50', 'bg-sky-50', 'bg-amber-50', 'bg-emerald-50', 'bg-purple-50', 'bg-rose-50', 'bg-teal-50', 'bg-indigo-50'];

    // Dynamic FAQ Items from CMS or defaults
    const faqList = (() => {
        const list = [];
        let i = 1;
        while (contents[`faq_${i}_q`] !== undefined || contents[`faq_${i}_a`] !== undefined) {
            const q = contents[`faq_${i}_q`];
            const a = contents[`faq_${i}_a`];
            if (q || a) {
                list.push({ q: q || '', a: a || '' });
            }
            i++;
        }
        if (list.length > 0) return list;
        return [
            {
                q: 'Apa fungsi utama taman alat BMKG?',
                a: 'Taman alat BMKG berfungsi sebagai lokasi terbuka berstandar internasional untuk menempatkan berbagai sensor dan instrumen observasi cuaca dan iklim (seperti suhu, kelembapan, tekanan, angin, radiasi matahari, dan curah hujan) secara akurat tanpa terhalang gedung atau pohon.'
            },
            {
                q: 'Mengapa penakar hujan atau sangkar cuaca harus diletakkan di atas rumput pendek?',
                a: 'Rumput pendek alami mencegah pantulan radiasi panas buatan (seperti pada semen atau aspal) serta mencegah cipratan air tanah yang dapat merusak akurasi sensor termometer dan penakar hujan, sesuai pedoman WMO (World Meteorological Organization).'
            },
            {
                q: 'Bagaimana cara menggunakan virtual tour 360° ini?',
                a: 'Cukup buka menu Virtual Tour 360°, lalu klik-tahan dan geser layar untuk melihat ke segala arah. Klik pada titik penanda merah di dekat alat untuk melihat nama, foto detail, penjelasan fungsi, dan audio panduannya.'
            },
            {
                q: 'Apakah data cuaca di website ini diperbarui secara berkala?',
                a: 'Ya, data cuaca terhubung langsung dengan layanan pengamatan dan prakiraan resmi BMKG yang diperbarui secara otomatis setiap beberapa jam.'
            }
        ];
    })();

    return (
        <>
            <Head title="Beranda - Taman Alat BMKG" />

            <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
                {/* Navbar */}
                <Navbar />

                {/* Hero Section */}
                <section id="beranda" className="pt-28 pb-16 md:pt-36 md:pb-24 lg:pt-40 lg:pb-28 bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900 text-white relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                        <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 text-blue-200 px-4 py-1.5 rounded-full text-xs font-semibold mb-6 backdrop-blur-xs">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                            <span>Eksplorasi Edukasi Digital Stasiun BMKG</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
                            {c('hero_label', 'Mengenal Cuaca Lebih Dekat dengan')} <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-sky-200 to-white">{c('hero_title', 'Taman Alat BMKG')}</span>
                        </h1>
                        <p className="mt-4 text-lg md:text-xl text-blue-100/90 max-w-3xl mx-auto mb-10 font-light leading-relaxed">
                            {c('hero_subtitle', 'Platform edukasi digital yang memberikan pengalaman imersif untuk mengeksplorasi berbagai instrumen meteorologi, klimatologi, dan geofisika.')}
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            {(() => {
                                const btn1Text = c('hero_cta_explore', 'Mulai Eksplorasi 360°');
                                const btn1Url = c('hero_cta_explore_url', '/virtual-tour');
                                const isBtn1Anchor = btn1Url.startsWith('http') || btn1Url.startsWith('#');
                                if (!btn1Text) return null;

                                const btnClass = "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3.5 px-8 rounded-full shadow-xl transition-transform transform hover:-translate-y-0.5 text-base flex items-center justify-center gap-2 border border-blue-300/30";

                                return isBtn1Anchor ? (
                                    <a
                                        href={btn1Url}
                                        target={btn1Url.startsWith('http') ? '_blank' : undefined}
                                        rel={btn1Url.startsWith('http') ? 'noopener noreferrer' : undefined}
                                        className={btnClass}
                                    >
                                        <span>🌐</span>
                                        <span>{btn1Text}</span>
                                    </a>
                                ) : (
                                    <Link href={btn1Url} className={btnClass}>
                                        <span>🌐</span>
                                        <span>{btn1Text}</span>
                                    </Link>
                                );
                            })()}

                            {(() => {
                                const btn2Text = c('hero_cta_about', 'Pelajari Lebih Lanjut');
                                const btn2Url = c('hero_cta_about_url', '#tentang');
                                const isBtn2Anchor = btn2Url.startsWith('http') || btn2Url.startsWith('#');
                                if (!btn2Text) return null;

                                const btnClass = "bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold py-3.5 px-8 rounded-full transition-colors text-base backdrop-blur-xs flex items-center justify-center gap-2";

                                return isBtn2Anchor ? (
                                    <a
                                        href={btn2Url}
                                        target={btn2Url.startsWith('http') ? '_blank' : undefined}
                                        rel={btn2Url.startsWith('http') ? 'noopener noreferrer' : undefined}
                                        className={btnClass}
                                    >
                                        <span>📖</span>
                                        <span>{btn2Text}</span>
                                    </a>
                                ) : (
                                    <Link href={btn2Url} className={btnClass}>
                                        <span>📖</span>
                                        <span>{btn2Text}</span>
                                    </Link>
                                );
                            })()}
                        </div>
                    </div>
                </section>

                {/* 1. INTERACTIVE TEASER CARD 360 (Banner Teaser Virtual Tour 360) */}
                <section className="relative -mt-10 md:-mt-14 z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                        {/* Mini 360 Interactive Preview Window */}
                        <div className="lg:col-span-7 h-72 lg:h-96 relative bg-gray-950 overflow-hidden">
                            <Pannellum
                                width="100%"
                                height="100%"
                                image="/images/virtual_tour_360.png"
                                pitch={0}
                                yaw={0}
                                hfov={95}
                                autoRotate={-1.5}
                                showZoomCtrl={false}
                                showFullscreenCtrl={false}
                                mouseZoom={false}
                                autoLoad
                            />
                            {/* Live Badge Overlay */}
                            <div className="absolute top-4 left-4 pointer-events-none z-10 flex items-center gap-2 bg-black/75 backdrop-blur-md text-white text-xs px-3.5 py-1.5 rounded-full border border-white/20">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                                <span>Live 360° Panorama Preview</span>
                            </div>
                            <div className="absolute bottom-3 left-4 pointer-events-none z-10 text-[11px] text-white/80 bg-black/60 px-3 py-1 rounded-lg backdrop-blur-xs">
                                🔄 Geser untuk memutar cuplikan
                            </div>
                        </div>

                        {/* CTA Text Column */}
                        <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-center bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/40">
                            <span className="text-xs uppercase tracking-wider text-blue-600 font-bold mb-2 flex items-center gap-1.5">
                                <span>👓</span> {c('teaser_badge', 'PENGALAMAN VIRTUAL IMERSIF')}
                            </span>
                            <h3 className="text-2xl font-extrabold text-gray-900 leading-snug mb-3">
                                {c('teaser_title', 'Jelajahi Taman Alat Secara Langsung (360°)')}
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed mb-6">
                                {c('teaser_desc', 'Rasakan pengalaman berkeliling di area terbuka Stasiun BMKG. Temukan letak setiap instrumen cuaca, amati fisiknya, dan akses panduan suara secara interaktif.')}
                            </p>
                            <div>
                                {(() => {
                                    const teaserUrl = c('teaser_button_url', '/virtual-tour');
                                    const isAnchor = teaserUrl.startsWith('http') || teaserUrl.startsWith('#');
                                    const btnClass = "inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3.5 rounded-2xl shadow-lg shadow-blue-500/25 transition-all hover:scale-102 text-sm";

                                    return isAnchor ? (
                                        <a
                                            href={teaserUrl}
                                            target={teaserUrl.startsWith('http') ? '_blank' : undefined}
                                            rel={teaserUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                                            className={btnClass}
                                        >
                                            <span>{c('teaser_button', 'Buka Virtual Tour Penuh')}</span>
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                                        </a>
                                    ) : (
                                        <Link href={teaserUrl} className={btnClass}>
                                            <span>{c('teaser_button', 'Buka Virtual Tour Penuh')}</span>
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                                        </Link>
                                    );
                                })()}
                            </div>
                        </div>
                    </div>
                </section>

                {/* 2. FITUR UNGGULAN / ALUR PEMBELAJARAN (4 Pilar Utama) */}
                <section id="fitur" className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <span className="text-xs uppercase tracking-wider text-blue-600 font-bold bg-blue-100/70 px-3 py-1 rounded-full">
                                Mengapa Belajar Disini?
                            </span>
                            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mt-3">Fitur Unggulan Platform</h2>
                            <div className="mt-2 w-24 h-1 bg-blue-500 mx-auto rounded"></div>
                            <p className="mt-4 text-base text-gray-600 max-w-2xl mx-auto">
                                Solusi terpadu belajar meteorologi dan klimatologi secara modern, mudah dipahami, dan interaktif.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {featureList.map((item, idx) => {
                                const icon = featureIcons[idx % featureIcons.length];
                                const bg = featureBgColors[idx % featureBgColors.length];
                                return (
                                    <div key={idx} className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1 group">
                                        <div className={`w-14 h-14 ${bg} rounded-2xl flex items-center justify-center text-3xl mb-5 group-hover:scale-110 transition-transform`}>
                                            {icon}
                                        </div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-gray-600 leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Cuaca Hari Ini Section */}
                <section id="cuaca" className="py-20 bg-white border-t border-gray-100">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <span className="text-xs uppercase tracking-wider text-blue-600 font-bold bg-blue-100/70 px-3 py-1 rounded-full">
                                Stasiun Pengamatan
                            </span>
                            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mt-3">Cuaca Hari Ini</h2>
                            <div className="mt-2 w-24 h-1 bg-blue-500 mx-auto rounded"></div>
                            <p className="mt-4 text-base text-gray-600">Pemantauan kondisi cuaca real-time dari BMKG untuk area Taman Alat.</p>
                        </div>

                        {loading && (
                            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center">
                                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                                <p className="text-gray-600">Memuat data cuaca...</p>
                            </div>
                        )}

                        {error && (
                            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center">
                                <p className="text-red-500">{error}</p>
                            </div>
                        )}

                        {!loading && !error && weather && weather.current && (
                            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                                {/* Weather Hero Card */}
                                <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white p-8 md:p-10">
                                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                                        <div className="flex items-center gap-6">
                                            {weather.current.icon_url && (
                                                <img src={weather.current.icon_url} alt={weather.current.weather_desc} className="w-20 h-20 md:w-24 md:h-24 drop-shadow-md" />
                                            )}
                                            <div>
                                                <p className="text-4xl md:text-5xl font-extrabold tracking-tight">
                                                    {weather.current.temperature}<span className="text-blue-300">°C</span>
                                                </p>
                                                <p className="text-blue-100 font-medium text-lg mt-1">{weather.current.weather_desc}</p>
                                            </div>
                                        </div>
                                        <div className="text-center md:text-right">
                                            <p className="text-blue-100 text-sm font-semibold">
                                                {weather.location?.desa}, {weather.location?.kecamatan}
                                            </p>
                                            <p className="text-blue-200 text-xs">
                                                {weather.location?.kotakab}, {weather.location?.provinsi}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Weather Details Grid */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-8">
                                    <div className="flex items-start gap-4">
                                        <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center shrink-0 text-blue-600 text-xl">
                                            🌡️
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 font-medium">Suhu Udara</p>
                                            <p className="text-xl font-bold text-gray-900">{weather.current.temperature}°C</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center shrink-0 text-blue-600 text-xl">
                                            💧
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 font-medium">Kelembapan Udara</p>
                                            <p className="text-xl font-bold text-gray-900">{weather.current.humidity}%</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center shrink-0 text-blue-600 text-xl">
                                            💨
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 font-medium">Kecepatan Angin</p>
                                            <p className="text-xl font-bold text-gray-900">{weather.current.wind_speed} km/j</p>
                                            <p className="text-xs text-gray-400">Arah: {weather.current.wind_direction}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center shrink-0 text-blue-600 text-xl">
                                            🌧️
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 font-medium">Curah Hujan</p>
                                            <p className="text-xl font-bold text-gray-900">
                                                {weather.current.precipitation && weather.current.precipitation > 0
                                                    ? `${weather.current.precipitation} mm`
                                                    : '0 mm'}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="px-8 pb-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-400 border-t border-gray-100 pt-4">
                                    <p>
                                        Sumber: {weather.source ?? 'BMKG'} • {" "}
                                        <span>Terakhir diperbarui: {weather.current.analysis_date ? weather.current.analysis_date.replace('T', ' ').slice(0, 16) : '-'} WIB</span>
                                    </p>
                                    <p>Update prakiraan otomatis setiap 3 jam</p>
                                </div>
                            </div>
                        )}
                    </div>
                </section>

                {/* 3. TENTANG KAMI SECTION (DENGAN FOTO NYATA & BADGE WMO) */}
                <section id="tentang" className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <span className="text-xs uppercase tracking-wider text-blue-600 font-bold bg-blue-100/70 px-3 py-1 rounded-full">
                                Profil Stasiun
                            </span>
                            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mt-3">{c('about_title', 'Tentang Taman Alat')}</h2>
                            <div className="mt-2 w-24 h-1 bg-blue-500 mx-auto rounded"></div>
                        </div>
                        <div className="flex flex-col md:flex-row items-center gap-12">
                            {/* Real Image Container with WMO Badge */}
                            <div className="md:w-1/2 w-full">
                                <div className="relative group rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900">
                                    <img
                                        src={c('about_image_url', '/images/automatic_weather_station.jpg')}
                                        alt={c('about_image_alt', 'Taman Alat Stasiun Meteorologi BMKG')}
                                        className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                    {/* Gradient overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none"></div>

                                    {/* WMO Badge */}
                                    {/* <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-lg border border-white/40 flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center text-lg font-bold shrink-0">
                                            🏛️
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-blue-900 leading-tight">
                                                {c('about_badge_wmo', 'Standar Resmi WMO (World Meteorological Organization)')}
                                            </p>
                                            <p className="text-[11px] text-gray-500">Stasiun Meteorologi Juanda Sidoarjo</p>
                                        </div>
                                    </div> */}
                                </div>
                            </div>

                            <div className="md:w-1/2">
                                <div className="inline-block bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full font-semibold mb-3">
                                    Standarisasi Observasi Cuaca
                                </div>
                                <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-5 leading-snug">
                                    {c('about_heading', 'Pusat Observasi Cuaca & Iklim Terstandarisasi')}
                                </h3>
                                <p className="text-gray-600 mb-5 leading-relaxed text-sm sm:text-base">
                                    {c('about_text1', 'Taman Alat BMKG (Badan Meteorologi, Klimatologi, dan Geofisika) adalah area observasi terbuka yang dirancang khusus untuk meletakkan berbagai instrumen pengukur unsur-unsur cuaca dan iklim secara akurat dan terstandarisasi.')}
                                </p>
                                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                                    {c('about_text2', 'Melalui website ini, kami bertujuan untuk mendekatkan ilmu meteorologi kepada masyarakat, pelajar, dan akademisi dengan menghadirkan simulasi kunjungan nyata melalui teknologi Virtual Reality 360 derajat.')}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Alat-Alat Section */}
                <section id="alat" className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <span className="text-xs uppercase tracking-wider text-blue-600 font-bold bg-blue-100/70 px-3 py-1 rounded-full">
                                Katalog Instrumen
                            </span>
                            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mt-3">Alat-Alat Taman BMKG</h2>
                            <div className="mt-2 w-24 h-1 bg-blue-500 mx-auto rounded"></div>
                            <p className="mt-4 text-base text-gray-600">Jelajahi setiap instrumen beserta fungsi dan cara kerjanya.</p>
                        </div>

                        <InstrumentCarousel instruments={instruments} />
                    </div>
                </section>

                {/* 4. SEKSI FAQ (Accordion Dropdown) */}
                <section id="faq" className="py-20 bg-gray-50 border-t border-gray-100">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-14">
                            <span className="text-xs uppercase tracking-wider text-blue-600 font-bold bg-blue-100/70 px-3 py-1 rounded-full">
                                Bantuan & Edukasi
                            </span>
                            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mt-3">Pertanyaan yang Sering Diajukan</h2>
                            <div className="mt-2 w-24 h-1 bg-blue-500 mx-auto rounded"></div>
                            <p className="mt-4 text-base text-gray-600">
                                Jawaban atas pertanyaan umum seputar taman alat cuaca dan penggunaan virtual tour.
                            </p>
                        </div>

                        <div className="space-y-4">
                            {faqList.map((item, idx) => {
                                const isOpen = openFaq === idx;
                                return (
                                    <div
                                        key={idx}
                                        className="bg-white rounded-2xl shadow-sm border border-gray-200/70 overflow-hidden transition-all duration-200"
                                    >
                                        <button
                                            onClick={() => toggleFaq(idx)}
                                            className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-bold text-gray-900 hover:text-blue-600 transition-colors"
                                        >
                                            <span className="text-base sm:text-lg flex items-center gap-3">
                                                <span className="text-blue-500 text-lg">❓</span>
                                                <span>{item.q}</span>
                                            </span>
                                            <span className={`transform transition-transform text-gray-400 text-xl font-mono shrink-0 ${isOpen ? 'rotate-180 text-blue-600' : ''}`}>
                                                ▼
                                            </span>
                                        </button>

                                        {isOpen && (
                                            <div className="px-6 pb-6 pt-1 text-gray-600 text-sm sm:text-base leading-relaxed border-t border-gray-100 bg-blue-50/20">
                                                {item.a}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <Footer contents={contents} />
            </div>
        </>
    );
}
