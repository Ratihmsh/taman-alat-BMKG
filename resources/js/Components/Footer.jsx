import { Link, usePage } from '@inertiajs/react';

export default function Footer({ contents: propContents }) {
    const { footer_contents, contents: pageContents } = usePage().props;
    const contents = propContents || footer_contents || pageContents || {};

    const c = (key, fallback = '') => contents[key] ?? fallback;

    const stationName = c('footer_station_name', 'STASIUN METEOROLOGI');
    const stationSubname = c('footer_station_subname', 'KELAS I JUANDA SIDOARJO');
    const description = c(
        'footer_description',
        c(
            'footer_tagline',
            'Unit Pelaksana Teknis Badan Meteorologi, Klimatologi, dan Geofisika yang menyediakan informasi cuaca penerbangan dan publik secara akurat and real-time untuk wilayah Jawa Timur.'
        )
    );

    const instagramUrl = c('footer_instagram_url', 'https://www.instagram.com/infobmkgjuanda/');
    const twitterUrl = c('footer_twitter_url', 'https://twitter.com/infobmkgjuanda');
    const facebookUrl = c('footer_facebook_url', 'https://www.facebook.com/infobmkgjuanda');

    const navTitle = c('footer_nav_title', 'NAVIGASI & LAYANAN');
    const defaultNavLinks = [
        { label: 'Beranda', url: '/' },
        { label: 'Virtual Tour 360°', url: '/virtual-tour' },
        { label: 'Informasi Alat', url: '/informasi-alat' },
        // { label: 'Simulasi Kerja Alat', url: '/detail-kerja-alat' },
        { label: 'Cuaca Terkini', url: '/#cuaca' },
        { label: 'Tentang Taman Alat', url: '/#tentang' },
        { label: 'FAQ & Bantuan', url: '/#faq' },
        { label: 'Portal Akses Admin', url: '/login' },
    ];

    let rawNavItems = defaultNavLinks;
    if (contents.footer_nav_links) {
        try {
            const parsed = typeof contents.footer_nav_links === 'string'
                ? JSON.parse(contents.footer_nav_links)
                : contents.footer_nav_links;
            if (Array.isArray(parsed) && parsed.length > 0) {
                rawNavItems = parsed;
            }
        } catch (e) {
            rawNavItems = defaultNavLinks;
        }
    }

    // Deduplikasi otomatis: Apabila ada URL yang sama, pertahankan salah satu saja (yang pertama)
    const navItems = [];
    const seenUrls = new Set();
    for (const item of rawNavItems) {
        if (!item || !item.url) continue;
        const normalized = item.url.trim().toLowerCase().replace(/\/+$/, '') || '/';
        if (!seenUrls.has(normalized)) {
            seenUrls.add(normalized);
            navItems.push(item);
        }
    }

    const contactTitle = c('footer_contact_title', 'KONTAK INSTANSI');
    const address = c(
        'footer_address',
        'Jl. Raya Bandara Juanda, Kec. Sedati, Kabupaten Sidoarjo, Jawa Timur, Kode Pos 61253'
    );
    const mapUrl =
        c('footer_map_url', '') ||
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

    const phone = c('footer_phone', '(031) 8667540');
    const phone24h = c('footer_phone_24h', '(031) 8668989');
    const email = c('footer_email', 'stamet.juanda@bmkg.go.id');

    return (
        <footer className="bg-white text-gray-600 border-t border-gray-200 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
                    {/* Kolom 1: Logo & Profil Singkat (5 Kolom di Desktop) */}
                    <div className="lg:col-span-5 flex flex-col">
                        <div className="flex items-center gap-3.5 mb-4">
                            <img
                                src="/images/logo-bmkg.png"
                                alt="Logo BMKG"
                                className="h-12 w-auto object-contain shrink-0"
                            />
                            <div className="leading-tight">
                                <h3 className="text-base font-black tracking-wide text-gray-900 uppercase">
                                    {stationName}
                                </h3>
                                <h4 className="text-sm font-black tracking-wide text-[#0284c7] uppercase">
                                    {stationSubname}
                                </h4>
                            </div>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed mb-6 font-normal">
                            {description}
                        </p>
                        {/* Ikon Sosial Media */}
                        <div className="flex items-center gap-3 mt-auto">
                            <a
                                href={instagramUrl || '#'}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Instagram BMKG Juanda"
                                className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-700 hover:text-pink-600 hover:border-pink-500 transition-colors"
                            >
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                </svg>
                            </a>
                            <a
                                href={twitterUrl || '#'}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Twitter / X BMKG Juanda"
                                className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-700 hover:text-sky-500 hover:border-sky-400 transition-colors"
                            >
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </a>
                            <a
                                href={facebookUrl || '#'}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Facebook BMKG Juanda"
                                className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-700 hover:text-blue-600 hover:border-blue-500 transition-colors"
                            >
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.6 5H18V0h-3.808C10.597 0 9 1.583 9 4.615V8z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Kolom 2: Navigasi & Layanan Gabungan (3 Kolom di Desktop) */}
                    <div className="lg:col-span-3">
                        <div className="border-b border-gray-200 pb-2 mb-4">
                            <h4 className="font-bold text-gray-900 tracking-wider text-sm uppercase">
                                {navTitle}
                            </h4>
                        </div>
                        <ul className="space-y-2.5 text-sm text-gray-600">
                            {navItems.map((item, idx) => (
                                <li key={idx}>
                                    {item.url && item.url.startsWith('http') ? (
                                        <a
                                            href={item.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="hover:text-[#0284c7] transition-colors inline-block"
                                        >
                                            {item.label}
                                        </a>
                                    ) : (
                                        <Link
                                            href={item.url || '#'}
                                            className="hover:text-[#0284c7] transition-colors inline-block"
                                        >
                                            {item.label}
                                        </Link>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Kolom 3: Kontak Instansi (4 Kolom di Desktop) */}
                    <div className="lg:col-span-4">
                        <div className="border-b border-gray-200 pb-2 mb-4">
                            <h4 className="font-bold text-gray-900 tracking-wider text-sm uppercase">
                                {contactTitle}
                            </h4>
                        </div>
                        <div className="text-sm text-gray-600 leading-relaxed space-y-3">
                            <p>
                                <a
                                    href={mapUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-[#0284c7] transition-colors inline-block whitespace-pre-line"
                                    title="Buka di Google Maps"
                                >
                                    {address}
                                </a>
                            </p>
                            <div className="space-y-1.5 pt-1">
                                {phone && (
                                    <p className="flex items-baseline gap-1.5">
                                        <span className="font-bold text-[#0284c7]">Telp:</span>
                                        <a
                                            href={`tel:${phone.replace(/[^0-9+]/g, '')}`}
                                            className="text-gray-700 hover:text-[#0284c7] transition-colors"
                                        >
                                            {phone}
                                        </a>
                                    </p>
                                )}
                                {phone24h && (
                                    <p className="flex items-baseline gap-1.5">
                                        <span className="font-bold text-[#0284c7]">Telp (24 Jam):</span>
                                        <a
                                            href={`tel:${phone24h.replace(/[^0-9+]/g, '')}`}
                                            className="text-gray-700 hover:text-[#0284c7] transition-colors"
                                        >
                                            {phone24h}
                                        </a>
                                    </p>
                                )}
                                {email && (
                                    <p className="flex items-baseline gap-1.5">
                                        <span className="font-bold text-[#0284c7]">Email:</span>
                                        <a
                                            href={`mailto:${email}`}
                                            className="text-gray-700 hover:text-[#0284c7] transition-colors"
                                        >
                                            {email}
                                        </a>
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Baris Hak Cipta */}
                <div className="mt-12 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-3">
                    <p>
                        &copy; {new Date().getFullYear()} Stasiun Meteorologi Kelas I Juanda Sidoarjo - BMKG. Hak cipta dilindungi undang-undang.
                    </p>
                    <p className="text-gray-400">
                        Taman Alat Digital 360°
                    </p>
                </div>
            </div>
        </footer>
    );
}
