import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';
import { useState } from 'react';
import axios from 'axios';

export default function Dashboard({ stats, latestActivity }) {
    const maxVisits = Math.max(5, ...stats.visitTrend.map((v) => v.total));

    // Modal detail kunjungan
    const [selectedDate, setSelectedDate] = useState(null);
    const [detailLoading, setDetailLoading] = useState(false);
    const [visitDetails, setVisitDetails] = useState(null);

    const handleBarClick = async (date) => {
        setSelectedDate(date);
        setDetailLoading(true);
        setVisitDetails(null);

        try {
            const res = await axios.get(route('admin.visits-by-date'), {
                params: { date },
            });
            setVisitDetails(res.data);
        } catch (error) {
            console.error('Failed to fetch visit details', error);
        } finally {
            setDetailLoading(false);
        }
    };

    const closeModal = () => {
        setSelectedDate(null);
        setVisitDetails(null);
    };

    const cards = [
        {
            label: 'Total Alat Terdaftar',
            value: stats.totalInstruments,
            sub: `${stats.activeInstruments} aktif`,
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
            ),
        },
        {
            label: 'Kunjungan Hari Ini',
            value: stats.todayVisits,
            sub: `${stats.monthVisits} bulan ini`,
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" /></svg>
            ),
        },
        {
            label: 'Titik Virtual Tour',
            value: stats.totalTourSpots,
            sub: `${stats.publishedTourSpots} dipublikasikan`,
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            ),
        },
    ];

    const actionColor = {
        create: 'bg-green-100 text-green-700',
        update: 'bg-blue-100 text-blue-700',
        delete: 'bg-red-100 text-red-700',
        other: 'bg-gray-100 text-gray-600',
    };

    return (
        <AdminLayout>
            <Head title="Admin Dashboard" />

            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-500 text-sm mt-1">Ringkasan data Taman Alat BMKG.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {cards.map((card) => (
                    <div key={card.label} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-sm text-gray-500">{card.label}</p>
                                <p className="text-3xl font-extrabold text-gray-900 mt-2">{card.value}</p>
                                <p className="text-xs text-gray-400 mt-1">{card.sub}</p>
                            </div>
                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                                {card.icon}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">Trafik Pengunjung (14 hari terakhir)</h2>
                            <p className="text-xs text-blue-600 mt-0.5 font-medium">💡 Klik batang diagram untuk melihat detail</p>
                        </div>
                        <p className="text-xs text-gray-400">per kunjungan halaman</p>
                    </div>

                    {stats.visitTrend.length === 0 ? (
                        <p className="text-gray-400 text-sm text-center py-12">Belum ada data kunjungan.</p>
                    ) : (
                        <div className="relative pt-6">
                            {/* Grid panduan horizontal */}
                            <div className="absolute inset-0 top-6 bottom-7 flex flex-col justify-between pointer-events-none">
                                <div className="border-b border-dashed border-gray-200 w-full"></div>
                                <div className="border-b border-dashed border-gray-200 w-full"></div>
                                <div className="border-b border-dashed border-gray-200 w-full"></div>
                                <div className="border-b border-gray-200 w-full"></div>
                            </div>

                            <div className="relative flex items-end gap-1.5 h-48 z-10">
                                {stats.visitTrend.map((item, i) => {
                                    const percent = (item.total / maxVisits) * 100;
                                    const height = item.total === 0 ? 3 : Math.max(8, percent);
                                    const isToday = i === stats.visitTrend.length - 1;
                                    return (
                                        <div
                                            key={i}
                                            onClick={() => handleBarClick(item.date)}
                                            className="flex-1 flex flex-col items-center justify-end h-full group cursor-pointer"
                                        >
                                            {/* Angka counter di atas batang */}
                                            <span
                                                className={`text-[10px] font-semibold mb-1 transition-transform group-hover:scale-125 ${
                                                    item.total > 0
                                                        ? isToday
                                                            ? 'text-blue-700 font-bold'
                                                            : 'text-gray-700 group-hover:text-blue-600'
                                                        : 'text-gray-300'
                                                }`}
                                            >
                                                {item.total}
                                            </span>

                                            {/* Batang chart */}
                                            <div
                                                className={`w-full rounded-t-md transition-all shadow-sm ${
                                                    item.total === 0
                                                        ? 'bg-gray-200 group-hover:bg-gray-300'
                                                        : isToday
                                                        ? 'bg-blue-600 shadow-blue-200 group-hover:bg-blue-700'
                                                        : 'bg-blue-400 group-hover:bg-blue-500'
                                                }`}
                                                style={{ height: `${height}%` }}
                                                title={`${item.date}: ${item.total} kunjungan (Klik untuk detail)`}
                                            ></div>

                                            {/* Label tanggal */}
                                            <span
                                                className={`text-[9px] mt-2 truncate w-full text-center ${
                                                    isToday ? 'font-bold text-blue-700' : 'text-gray-500 group-hover:text-gray-900'
                                                }`}
                                            >
                                                {item.date?.slice(5)}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>

                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-4">Cuaca Terakhir</h2>
                    {stats.latestWeather ? (
                        <div>
                            <div className="flex items-center gap-4 mb-4">
                                {stats.latestWeather.icon_url && (
                                    <img
                                        src={stats.latestWeather.icon_url}
                                        alt={stats.latestWeather.weather_desc}
                                        className="w-16 h-16"
                                    />
                                )}
                                <div>
                                    <p className="text-4xl font-extrabold text-gray-900">
                                        {stats.latestWeather.temperature}°C
                                    </p>
                                    <p className="text-blue-600 font-medium">{stats.latestWeather.weather_desc}</p>
                                </div>
                            </div>
                            <div className="space-y-2 text-sm text-gray-600">
                                <p>📍 {stats.latestWeather.location}</p>
                                <p>💧 Kelembapan: {stats.latestWeather.humidity}%</p>
                                <p>💨 Angin: {stats.latestWeather.wind_speed} km/j ({stats.latestWeather.wind_direction})</p>
                                <p className="text-xs text-gray-400">
                                    Update: {stats.latestWeather.updated_at ? String(stats.latestWeather.updated_at).replace('T', ' ').slice(0, 16) : '-'} WIB
                                </p>
                            </div>
                        </div>
                    ) : (
                        <p className="text-gray-400 text-sm">Data cuaca tidak tersedia.</p>
                    )}
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Aktivitas Terakhir</h2>
                {latestActivity.length === 0 ? (
                    <p className="text-gray-400 text-sm">Belum ada aktivitas tercatat.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-sm">
                            <thead>
                                <tr className="border-b border-gray-200 text-left text-gray-500">
                                    <th className="py-2 pr-4 font-medium">Admin</th>
                                    <th className="py-2 pr-4 font-medium">Aksi</th>
                                    <th className="py-2 pr-4 font-medium">Keterangan</th>
                                    <th className="py-2 font-medium">Waktu</th>
                                </tr>
                            </thead>
                            <tbody>
                                {latestActivity.map((log) => (
                                    <tr key={log.id} className="border-b border-gray-100">
                                        <td className="py-2 pr-4">{log.user?.name ?? 'Sistem'}</td>
                                        <td className="py-2 pr-4">
                                            <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${actionColor[log.action] ?? actionColor.other}`}>
                                                {log.action}
                                            </span>
                                        </td>
                                        <td className="py-2 pr-4 text-gray-600">{log.description}</td>
                                        <td className="py-2 text-gray-400 whitespace-nowrap">
                                            {log.created_at}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Modal Detail Kunjungan */}
            {selectedDate && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
                    <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col">
                        {/* Header Modal */}
                        <div className="p-6 bg-gradient-to-r from-blue-600 to-indigo-700 text-white flex items-center justify-between">
                            <div>
                                <h3 className="text-xl font-bold">Detail Pengunjung</h3>
                                <p className="text-blue-100 text-sm mt-0.5">
                                    Tanggal: <span className="font-semibold text-white">{selectedDate}</span>
                                </p>
                            </div>
                            <button
                                onClick={closeModal}
                                className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors text-lg"
                                title="Tutup"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Konten Modal */}
                        <div className="p-6 overflow-y-auto flex-1">
                            {detailLoading ? (
                                <div className="py-12 flex flex-col items-center justify-center text-gray-400">
                                    <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-3"></div>
                                    <p className="text-sm">Memuat data pengunjung...</p>
                                </div>
                            ) : visitDetails ? (
                                <div className="space-y-6">
                                    {/* Stat Mini Cards */}
                                    <div className="grid grid-cols-3 gap-3">
                                        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 text-center">
                                            <p className="text-xs text-blue-600 font-medium">Total Kunjungan</p>
                                            <p className="text-2xl font-black text-blue-900 mt-1">
                                                {visitDetails.summary.total}
                                            </p>
                                        </div>
                                        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 text-center">
                                            <p className="text-xs text-emerald-600 font-medium">Beranda ( / )</p>
                                            <p className="text-2xl font-black text-emerald-900 mt-1">
                                                {visitDetails.summary.home}
                                            </p>
                                        </div>
                                        <div className="bg-purple-50 border border-purple-100 rounded-2xl p-4 text-center">
                                            <p className="text-xs text-purple-600 font-medium">Virtual Tour</p>
                                            <p className="text-2xl font-black text-purple-900 mt-1">
                                                {visitDetails.summary.virtual_tour}
                                            </p>
                                        </div>
                                    </div>

                                    {/* List Log Pengunjung */}
                                    <div>
                                        <h4 className="text-sm font-bold text-gray-800 mb-3 flex items-center justify-between">
                                            <span>Daftar Riwayat Kunjungan</span>
                                            <span className="text-xs font-normal text-gray-500">
                                                {visitDetails.visits.length} record ditemukan
                                            </span>
                                        </h4>

                                        {visitDetails.visits.length === 0 ? (
                                            <div className="text-center py-8 bg-gray-50 rounded-2xl border border-gray-100 text-gray-400 text-sm">
                                                Tidak ada kunjungan pada tanggal ini.
                                            </div>
                                        ) : (
                                            <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
                                                <div className="max-h-72 overflow-y-auto">
                                                    <table className="w-full text-left text-xs">
                                                        <thead className="bg-gray-50 text-gray-500 uppercase sticky top-0 border-b border-gray-200">
                                                            <tr>
                                                                <th className="py-2.5 px-4 font-semibold">Jam</th>
                                                                <th className="py-2.5 px-4 font-semibold">Halaman</th>
                                                                <th className="py-2.5 px-4 font-semibold">IP Address</th>
                                                                <th className="py-2.5 px-4 font-semibold">User Agent / Browser</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody className="divide-y divide-gray-100">
                                                            {visitDetails.visits.map((visit) => {
                                                                const time = visit.visited_at
                                                                    ? new Date(visit.visited_at).toLocaleTimeString('id-ID', {
                                                                          hour: '2-digit',
                                                                          minute: '2-digit',
                                                                          second: '2-digit',
                                                                      })
                                                                    : '-';

                                                                return (
                                                                    <tr key={visit.id} className="hover:bg-blue-50/40 transition-colors">
                                                                        <td className="py-2.5 px-4 font-medium text-gray-800 whitespace-nowrap">
                                                                            {time} WIB
                                                                        </td>
                                                                        <td className="py-2.5 px-4">
                                                                            <span
                                                                                className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                                                                                    visit.page === '/'
                                                                                        ? 'bg-emerald-100 text-emerald-800'
                                                                                        : 'bg-purple-100 text-purple-800'
                                                                                }`}
                                                                            >
                                                                                {visit.page === '/' ? 'Beranda' : 'Virtual Tour'}
                                                                            </span>
                                                                        </td>
                                                                        <td className="py-2.5 px-4 text-gray-600 font-mono text-[11px]">
                                                                            {visit.ip_address ?? '127.0.0.1'}
                                                                        </td>
                                                                        <td className="py-2.5 px-4 text-gray-500 max-w-xs truncate" title={visit.user_agent}>
                                                                            {visit.user_agent ?? '-'}
                                                                        </td>
                                                                    </tr>
                                                                );
                                                            })}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <p className="text-center text-gray-400 py-8 text-sm">Gagal memuat data kunjungan.</p>
                            )}
                        </div>

                        {/* Footer Modal */}
                        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
                            <button
                                onClick={closeModal}
                                className="px-5 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 text-gray-800 text-sm font-semibold transition-colors"
                            >
                                Tutup
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}