import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

const navItems = [
    { name: 'Dashboard', href: '/admin', end: true },
    { name: 'Data Alat', href: '/admin/instruments' },
    { name: 'Virtual Tour', href: '/admin/tour-spots' },
    { name: 'Konten Halaman', href: '/admin/content' },
    { name: 'Log Aktivitas', href: '/admin/logs' },
    { name: 'Pengaturan Akun', href: '/admin/users' },
];

export default function AdminLayout({ children }) {
    const { url, props } = usePage();
    const user = props?.auth?.user ?? null;
    const adminName = user?.name ?? 'Administrator';
    const flash = props?.flash ?? {};
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const isActive = (href, end = false) => {
        if (end) return url === href;
        return url.startsWith(href);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="fixed top-0 left-0 h-full w-64 bg-gradient-to-b from-blue-900 via-blue-800 to-indigo-900 text-white shadow-xl z-40 hidden md:flex flex-col">
                <div className="px-6 py-6 border-b border-white/10">
                    <div className="flex items-center gap-3">
                        <img src="/images/logo-bmkg.png" alt="Logo BMKG" className="h-9 w-auto" />
                        <span className="font-extrabold text-xl tracking-tight">TamanAlat<span className="text-blue-300">BMKG</span></span>
                    </div>
                    <p className="text-blue-300 text-xs font-medium mt-2">Admin Panel</p>
                </div>

                <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                                isActive(item.href, item.end)
                                    ? 'bg-white/15 text-white shadow-inner'
                                    : 'text-blue-200 hover:bg-white/10 hover:text-white'
                            }`}
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>

                <div className="px-4 py-4 border-t border-white/10">
                    <form method="POST" action={route('logout')}>
                        <input
                            type="hidden"
                            name="_token"
                            value={typeof document !== 'undefined' ? document.querySelector('meta[name="csrf-token"]')?.content ?? '' : ''}
                        />
                        <button
                            type="submit"
                            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-red-300 hover:bg-white/10 hover:text-red-200 transition-colors"
                        >
                            Logout
                        </button>
                    </form>
                </div>
            </nav>

            <div className="md:pl-64">
                <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
                    <div className="flex items-center justify-between px-4 sm:px-8 py-4">
                        <div className="md:hidden flex items-center gap-3">
                            <button
                                type="button"
                                onClick={() => setMobileMenuOpen((prev) => !prev)}
                                className="p-2 rounded-lg text-gray-600 hover:bg-gray-100"
                                aria-label="Buka menu"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                            <img src="/images/logo-bmkg.png" alt="Logo BMKG" className="h-8 w-auto" />
                            <span className="font-extrabold text-lg text-blue-800 tracking-tight">TamanAlat<span className="text-blue-500">BMKG</span></span>
                        </div>
                        <div className="hidden md:flex items-center text-sm text-gray-500">
                            <Link href="/" className="hover:text-blue-600 transition-colors">Lihat Website</Link>
                        </div>
                        <Link
                            href="/admin/users"
                            className="flex items-center gap-3 rounded-xl px-2 py-1 hover:bg-gray-100 transition-colors"
                            title="Pengaturan Akun Admin"
                        >
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-semibold text-gray-800">{adminName}</p>
                                <p className="text-xs text-gray-500">{user?.role === 'super' ? 'Super Admin' : 'Editor'}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center font-bold">
                                {adminName.charAt(0).toUpperCase()}
                            </div>
                        </Link>
                    </div>
                    {mobileMenuOpen && (
                        <div className="md:hidden border-t border-gray-200 bg-blue-900 text-white px-4 py-3 space-y-1">
                            {navItems.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`block px-3 py-2 rounded-lg text-sm font-medium ${
                                        isActive(item.href, item.end)
                                            ? 'bg-white/15 text-white'
                                            : 'text-blue-200 hover:bg-white/10 hover:text-white'
                                    }`}
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    )}
                </header>

                {Object.keys(flash).length > 0 && (
                    <div className="px-4 sm:px-8 mt-4">
                        {flash.success && (
                            <div className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3 rounded-lg">
                                {flash.success}
                            </div>
                        )}
                        {flash.error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">
                                {flash.error}
                            </div>
                        )}
                    </div>
                )}

                <main className="px-4 sm:px-8 py-6">{children}</main>
            </div>
        </div>
    );
}