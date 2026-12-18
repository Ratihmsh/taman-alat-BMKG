import React, { useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';

/**
 * Komponen Kartu Cetak QR Code Resmi Taman Alat BMKG Juanda
 * Didesain rapi, berbingkai resmi, siap di-download PNG/SVG atau langsung di-print.
 */
export default function InstrumentQrCard({ instrument, baseUrl }) {
    const cardRef = useRef(null);
    const targetUrl = `${baseUrl || (typeof window !== 'undefined' ? window.location.origin : '')}/virtual-tour?id=${instrument.id}&popup=1`;

    const downloadSvg = () => {
        const svgElement = cardRef.current?.querySelector('svg');
        if (!svgElement) return;

        const svgData = new XMLSerializer().serializeToString(svgElement);
        const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
        const svgUrl = URL.createObjectURL(svgBlob);
        const downloadLink = document.createElement('a');
        downloadLink.href = svgUrl;
        downloadLink.download = `QR-BMKG-${instrument.name.replace(/\s+/g, '-').toLowerCase()}.svg`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        URL.revokeObjectURL(svgUrl);
    };

    const downloadCardPng = () => {
        const cardElement = cardRef.current;
        if (!cardElement) return;

        const svgElement = cardElement.querySelector('svg');
        if (!svgElement) return;

        // Render card to canvas
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const width = 800;
        const height = 1000;
        canvas.width = width;
        canvas.height = height;

        // Background
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);

        // Header Background
        const grad = ctx.createLinearGradient(0, 0, width, 180);
        grad.addColorStop(0, '#003366');
        grad.addColorStop(1, '#005599');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, 160);

        // Header Text
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 32px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BMKG JUANDA', width / 2, 60);

        ctx.font = '600 20px sans-serif';
        ctx.fillStyle = '#99ccff';
        ctx.fillText('TAMAN ALAT METEOROLOGI EDUKATIF', width / 2, 95);

        ctx.font = '14px sans-serif';
        ctx.fillStyle = '#e2e8f0';
        ctx.fillText('Pindai QR Code untuk melihat Cara Kerja & Simulasi Alat', width / 2, 130);

        // Outer border
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 4;
        ctx.strokeRect(20, 20, width - 40, height - 40);

        // Instrument Name Box
        ctx.fillStyle = '#f8fafc';
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2;
        ctx.fillRect(50, 190, width - 100, 110);
        ctx.strokeRect(50, 190, width - 100, 110);

        // Badge Category
        ctx.fillStyle = '#0284c7';
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText(`KATEGORI: ${(instrument.category || 'METEOROLOGI').toUpperCase()}`, width / 2, 225);

        // Name
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 28px sans-serif';
        // Wrap name if too long
        const name = instrument.name || 'Nama Alat';
        ctx.fillText(name, width / 2, 270);

        // Draw QR Code
        const svgData = new XMLSerializer().serializeToString(svgElement);
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));

        img.onload = () => {
            const qrSize = 420;
            const qrX = (width - qrSize) / 2;
            const qrY = 330;

            // QR Box border
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(qrX - 15, qrY - 15, qrSize + 30, qrSize + 30);
            ctx.strokeStyle = '#0284c7';
            ctx.lineWidth = 3;
            ctx.strokeRect(qrX - 15, qrY - 15, qrSize + 30, qrSize + 30);

            ctx.drawImage(img, qrX, qrY, qrSize, qrSize);

            // Instructions Below QR
            ctx.fillStyle = '#334155';
            ctx.font = 'bold 18px sans-serif';
            ctx.fillText('Arahkan Kamera HP / QR Scanner ke kode di atas', width / 2, 810);

            ctx.font = '14px sans-serif';
            ctx.fillStyle = '#64748b';
            ctx.fillText(targetUrl, width / 2, 840);

            // Footer note
            ctx.fillStyle = '#f1f5f9';
            ctx.fillRect(40, 880, width - 80, 70);
            ctx.fillStyle = '#475569';
            ctx.font = 'italic 14px sans-serif';
            ctx.fillText('Stasiun Meteorologi Kelas I Juanda Sidoarjo - Jawa Timur', width / 2, 915);
            ctx.font = '12px sans-serif';
            ctx.fillText('© Media Edukasi Interaktif Taman Alat BMKG', width / 2, 935);

            // Trigger Download
            const pngUrl = canvas.toDataURL('image/png');
            const link = document.createElement('a');
            link.href = pngUrl;
            link.download = `QR-Card-${instrument.name.replace(/\s+/g, '-').toLowerCase()}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        };
    };

    const handlePrint = () => {
        const printWindow = window.open('', '_blank', 'width=850,height=950');
        if (!printWindow) return;

        const cardHtml = cardRef.current?.innerHTML;

        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Cetak QR Code - ${instrument.name}</title>
                <style>
                    @page {
                        size: A4 portrait;
                        margin: 1.5cm;
                    }
                    body {
                        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
                        background: #fff;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        min-height: 100vh;
                        margin: 0;
                        padding: 0;
                    }
                    .print-container {
                        width: 100%;
                        max-width: 450px;
                        margin: 0 auto;
                        border: 2px solid #0f172a;
                        border-radius: 16px;
                        overflow: hidden;
                        text-align: center;
                        box-shadow: none;
                    }
                    .header {
                        background: #003366;
                        color: white;
                        padding: 20px 16px;
                    }
                    .header h1 {
                        margin: 0;
                        font-size: 20px;
                        letter-spacing: 1px;
                        font-weight: 800;
                    }
                    .header h2 {
                        margin: 4px 0 0;
                        font-size: 12px;
                        color: #93c5fd;
                        text-transform: uppercase;
                        letter-spacing: 0.5px;
                    }
                    .content {
                        padding: 24px 20px;
                        background: #ffffff;
                    }
                    .badge {
                        display: inline-block;
                        padding: 4px 12px;
                        background: #e0f2fe;
                        color: #0369a1;
                        border-radius: 9999px;
                        font-size: 11px;
                        font-weight: 700;
                        margin-bottom: 8px;
                        text-transform: uppercase;
                    }
                    .title {
                        font-size: 22px;
                        font-weight: 800;
                        color: #0f172a;
                        margin: 0 0 16px;
                    }
                    .qr-wrap {
                        display: inline-block;
                        padding: 16px;
                        background: white;
                        border: 2px solid #0284c7;
                        border-radius: 12px;
                        margin: 10px 0 16px;
                    }
                    .qr-wrap svg {
                        display: block;
                        width: 240px;
                        height: 240px;
                    }
                    .desc {
                        font-size: 13px;
                        color: #334155;
                        font-weight: 600;
                        margin: 0 0 6px;
                    }
                    .url {
                        font-size: 10px;
                        color: #64748b;
                        word-break: break-all;
                        margin: 0 0 16px;
                    }
                    .footer {
                        border-top: 1px dashed #cbd5e1;
                        padding: 12px 16px;
                        font-size: 10px;
                        color: #64748b;
                        background: #f8fafc;
                    }
                </style>
            </head>
            <body>
                <div class="print-container">
                    <div class="header">
                        <h1>BMKG JUANDA</h1>
                        <h2>Taman Alat Meteorologi Edukatif</h2>
                    </div>
                    <div class="content">
                        <span class="badge">${instrument.category || 'Meteorologi'}</span>
                        <h3 class="title">${instrument.name}</h3>
                        <div class="qr-wrap">
                            ${cardElementToSvgHtml(cardRef.current)}
                        </div>
                        <p class="desc">📲 Pindai QR Code untuk melihat simulasi & cara kerja alat</p>
                        <p class="url">${targetUrl}</p>
                    </div>
                    <div class="footer">
                        <strong>Stasiun Meteorologi Kelas I Juanda Sidoarjo</strong><br/>
                        Media Edukasi Digital Taman Alat
                    </div>
                </div>
                <script>
                    window.onload = function() {
                        window.focus();
                        window.print();
                        setTimeout(() => window.close(), 1000);
                    };
                </script>
            </body>
            </html>
        `);
        printWindow.document.close();
    };

    function cardElementToSvgHtml(root) {
        const svg = root?.querySelector('svg');
        return svg ? svg.outerHTML : '';
    }

    return (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col items-center">
            {/* Display / Render Box */}
            <div ref={cardRef} className="w-full flex flex-col items-center">
                {/* Header Card */}
                <div className="w-full bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white p-4 text-center">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/30 text-blue-200 text-[10px] font-bold tracking-wider uppercase mb-1">
                        BMKG Juanda
                    </div>
                    <h4 className="text-base font-extrabold tracking-tight">Taman Alat Meteorologi</h4>
                    <p className="text-[11px] text-blue-200/80">Scan untuk Eksplorasi Cara Kerja & Simulasi</p>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col items-center text-center w-full">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-200 mb-2">
                        {instrument.category || 'Meteorologi'}
                    </span>
                    <h3 className="text-lg font-bold text-slate-800 leading-snug mb-3 line-clamp-2">
                        {instrument.name}
                    </h3>

                    {/* QR Code Container */}
                    <div className="p-3 bg-white rounded-2xl border-2 border-blue-600 shadow-sm inline-block mb-3">
                        <QRCodeSVG
                            value={targetUrl}
                            size={180}
                            level="H"
                            includeMargin={false}
                        />
                    </div>

                    <p className="text-xs font-semibold text-slate-700 flex items-center gap-1 justify-center">
                        <span>📷</span> Arahkan kamera smartphone ke QR
                    </p>
                    <p className="text-[10px] text-slate-400 mt-1 max-w-[240px] truncate" title={targetUrl}>
                        {targetUrl}
                    </p>
                </div>

                {/* Footer Tag */}
                <div className="w-full border-t border-dashed border-slate-200 bg-slate-50 py-2.5 px-4 text-center text-[10px] text-slate-500">
                    Stasiun Meteorologi Kelas I Juanda Sidoarjo
                </div>
            </div>

            {/* Action Buttons */}
            <div className="w-full p-1 bg-slate-100 border-t border-slate-200 grid gap-2">
                <button
                    type="button"
                    onClick={downloadCardPng}
                    className="flex flex-col items-center justify-center p-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition shadow-2xs cursor-pointer"
                    title="Download kartu PNG siap print"
                >
                    <span className="text-sm">🖼️</span>
                    <span className="mt-0.5">PNG Card</span>
                </button>
                {/* <button
                    type="button"
                    onClick={downloadSvg}
                    className="flex flex-col items-center justify-center p-2 rounded-xl bg-white border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 transition cursor-pointer"
                    title="Download kode QR murni (vektor SVG)"
                >
                    <span className="text-sm">📐</span>
                    <span className="mt-0.5">QR SVG</span>
                </button> */}
                {/* <button
                    type="button"
                    onClick={handlePrint}
                    className="flex flex-col items-center justify-center p-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition shadow-2xs cursor-pointer"
                    title="Cetak langsung ke printer atau Save as PDF"
                >
                    <span className="text-sm">🖨️</span>
                    <span className="mt-0.5">Print / PDF</span>
                </button> */}
            </div>
        </div>
    );
}
