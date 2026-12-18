import React, { useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';

/**
 * Modal Cetak / Ekspor Batch Semua QR Code Alat BMKG Juanda
 * Memungkinkan mencetak lembaran A4 berisi grid kartu QR Code untuk seluruh alat yang aktif.
 */
export default function BatchQrModal({ isOpen, onClose, instruments, baseUrl }) {
    if (!isOpen) return null;

    const printContainerRef = useRef(null);
    const domain = baseUrl || (typeof window !== 'undefined' ? window.location.origin : '');

    const handlePrintAll = () => {
        const printWindow = window.open('', '_blank', 'width=1000,height=900');
        if (!printWindow) return;

        const cards = instruments.map((inst) => {
            const url = `${domain}/virtual-tour?id=${inst.id}&popup=1`;
            return `
                <div class="qr-item">
                    <div class="header">
                        <h4>BMKG JUANDA</h4>
                        <span>${inst.category || 'Meteorologi'}</span>
                    </div>
                    <div class="body">
                        <div class="title">${inst.name}</div>
                        <div class="qr-box" id="qr-${inst.id}"></div>
                        <p class="scan-text">📲 Scan untuk Simulasi & Cara Kerja</p>
                        <p class="url">${url}</p>
                    </div>
                    <div class="footer">Taman Alat Meteorologi Edukatif</div>
                </div>
            `;
        }).join('');

        // SVG data mapping
        const qrSvgScripts = instruments.map((inst) => {
            const el = document.getElementById(`preview-qr-${inst.id}`);
            const svgHtml = el ? el.innerHTML : '';
            return `
                document.getElementById('qr-${inst.id}').innerHTML = ${JSON.stringify(svgHtml)};
            `;
        }).join('\n');

        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Cetak Semua QR Code Alat - BMKG Juanda</title>
                <style>
                    @page {
                        size: A4 portrait;
                        margin: 1cm;
                    }
                    body {
                        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
                        margin: 0;
                        padding: 10px;
                        background: #fff;
                    }
                    .grid-container {
                        display: grid;
                        grid-template-columns: repeat(2, 1fr);
                        gap: 15px;
                    }
                    .qr-item {
                        border: 2px solid #0f172a;
                        border-radius: 12px;
                        overflow: hidden;
                        text-align: center;
                        background: #fff;
                        page-break-inside: avoid;
                        margin-bottom: 10px;
                    }
                    .header {
                        background: #003366;
                        color: #fff;
                        padding: 8px 10px;
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                    }
                    .header h4 {
                        margin: 0;
                        font-size: 13px;
                        font-weight: 800;
                    }
                    .header span {
                        font-size: 10px;
                        background: #0284c7;
                        padding: 2px 8px;
                        border-radius: 10px;
                        text-transform: uppercase;
                        font-weight: bold;
                    }
                    .body {
                        padding: 12px 10px;
                    }
                    .title {
                        font-size: 15px;
                        font-weight: 800;
                        color: #0f172a;
                        margin-bottom: 8px;
                        height: 38px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                    .qr-box {
                        display: inline-block;
                        padding: 8px;
                        border: 1.5px solid #0284c7;
                        border-radius: 8px;
                        background: #fff;
                        margin-bottom: 6px;
                    }
                    .qr-box svg {
                        display: block;
                        width: 130px;
                        height: 130px;
                    }
                    .scan-text {
                        font-size: 11px;
                        font-weight: bold;
                        color: #334155;
                        margin: 4px 0 2px;
                    }
                    .url {
                        font-size: 9px;
                        color: #64748b;
                        word-break: break-all;
                        margin: 0;
                    }
                    .footer {
                        border-top: 1px dashed #cbd5e1;
                        padding: 5px;
                        font-size: 9px;
                        color: #64748b;
                        background: #f8fafc;
                        font-weight: 600;
                    }
                </style>
            </head>
            <body>
                <div class="grid-container">
                    ${cards}
                </div>
                <script>
                    window.onload = function() {
                        ${qrSvgScripts}
                        window.focus();
                        setTimeout(() => {
                            window.print();
                        }, 500);
                    };
                </script>
            </body>
            </html>
        `);
        printWindow.document.close();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
            <div
                className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-slate-50">
                    <div>
                        <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                            <span>🖨️</span> Ekspor & Cetak QR Code Alat ({instruments.length} Alat)
                        </h2>
                        <p className="text-xs text-gray-500 mt-0.5">
                            Cetak batch kartu QR Code resmi untuk ditempel pada instrumen fisik Taman Alat BMKG Juanda.
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={handlePrintAll}
                            className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition flex items-center gap-1.5 shadow-sm cursor-pointer"
                        >
                            <span>🖨️</span> Cetak Semua Lembar A4
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-700 text-2xl leading-none px-2 cursor-pointer"
                        >
                            ×
                        </button>
                    </div>
                </div>

                {/* Grid List */}
                <div className="p-6 overflow-y-auto max-h-[70vh] bg-slate-100">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {instruments.map((inst) => {
                            const targetUrl = `${domain}/virtual-tour?id=${inst.id}&popup=1`;
                            return (
                                <div key={inst.id} className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col items-center text-center shadow-2xs">
                                    <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full mb-1">
                                        {inst.category || 'Meteorologi'}
                                    </span>
                                    <h4 className="text-sm font-bold text-slate-800 line-clamp-1 mb-2" title={inst.name}>
                                        {inst.name}
                                    </h4>

                                    <div id={`preview-qr-${inst.id}`} className="p-2 border border-blue-500 rounded-lg bg-white mb-2">
                                        <QRCodeSVG
                                            value={targetUrl}
                                            size={120}
                                            level="M"
                                        />
                                    </div>

                                    <p className="text-[10px] text-slate-400 truncate w-full" title={targetUrl}>
                                        {targetUrl}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Footer Notes */}
                <div className="px-6 py-3 bg-white border-t border-slate-200 text-xs text-slate-500 flex items-center justify-between">
                    <span>💡 Tips: Gunakan opsi cetak <b>"Save as PDF"</b> di browser untuk menyimpan file lembaran sebelum mencetak fisik.</span>
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
                    >
                        Tutup
                    </button>
                </div>
            </div>
        </div>
    );
}
