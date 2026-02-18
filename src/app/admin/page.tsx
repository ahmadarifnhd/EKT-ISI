"use client";

import { useEffect, useState, useRef } from "react";
import { Download, FileDown, FileSpreadsheet, Loader2, RefreshCcw } from "lucide-react";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface Peserta {
    id: string;
    nama: string;
    jenisKelamin: string;
    tempatLahir: string;
    tanggalLahir: string;
    cabang: string;
    jenjangTingkatan: string;
    alamat: string | null;
    telepon: string | null;
    createdAt: string;
}

export default function AdminPage() {
    const [pesertaList, setPesertaList] = useState<Peserta[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const tableRef = useRef<HTMLDivElement>(null);

    const fetchData = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const res = await fetch("/api/peserta");
            const contentType = res.headers.get("content-type");

            if (contentType && contentType.includes("application/json")) {
                const data = await res.json();
                if (!res.ok) {
                    throw new Error(data.details || data.error || "Gagal mengambil data dari server");
                }
                setPesertaList(data);
            } else {
                const text = await res.text();
                if (text.includes("junction point") || text.includes("os error")) {
                    throw new Error("Sistem File FAT32 Tidak Mendukung. Mohon pindahkan folder proyek ke Drive C: (NTFS).");
                }
                throw new Error("Server mengirim respon tidak valid (HTML).");
            }
        } catch (error: any) {
            console.error("Error fetching data:", error);
            setError(error.message || "Terjadi kesalahan saat menghubungi server");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const exportToExcel = () => {
        const worksheet = XLSX.utils.json_to_sheet(
            pesertaList.map((p) => ({
                Nama: p.nama,
                "L/P": p.jenisKelamin,
                "Tempat Lahir": p.tempatLahir,
                "Tanggal Lahir": new Date(p.tanggalLahir).toLocaleDateString("id-ID"),
                Cabang: p.cabang,
                Tingkatan: p.jenjangTingkatan,
                Alamat: p.alamat || "-",
                Telepon: p.telepon || "-",
                Mendaftar: new Date(p.createdAt).toLocaleString("id-ID"),
            }))
        );
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Data Peserta");
        XLSX.writeFile(workbook, "Data_Peserta_EKT.xlsx");
    };

    const exportToPDF = async () => {
        if (!tableRef.current) return;

        // Temporarily adjust style for better PDF capture
        const originalStyle = tableRef.current.style.width;
        tableRef.current.style.width = "1200px"; // Force a wider width for capture

        const canvas = await html2canvas(tableRef.current, {
            scale: 2,
            useCORS: true,
            backgroundColor: "#1e293b",
        });

        tableRef.current.style.width = originalStyle;

        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF("l", "mm", "a4");
        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.save("Data_Peserta_EKT.pdf");
    };

    return (
        <div className="p-4 md:p-8 space-y-6 min-h-screen bg-[#0f172a] text-gray-200">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-white">Data Pendaftaran EKT</h1>
                    <p className="text-gray-400">Kelola dan ekspor data peserta pendaftaran</p>
                </div>

                <div className="flex flex-wrap gap-2">
                    <button
                        onClick={fetchData}
                        className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors border border-gray-700"
                        title="Refresh Data"
                    >
                        <RefreshCcw size={20} className={isLoading ? "animate-spin" : ""} />
                    </button>

                    <button
                        onClick={exportToExcel}
                        className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors border border-green-500 shadow-sm"
                    >
                        <FileSpreadsheet size={20} />
                        <span>Excel</span>
                    </button>

                    <button
                        onClick={exportToPDF}
                        className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors border border-red-500 shadow-sm"
                    >
                        <FileDown size={20} />
                        <span>PDF</span>
                    </button>
                </div>
            </div>

            <div className="bg-[#1e293b] rounded-xl border border-gray-700 overflow-hidden shadow-xl" ref={tableRef}>
                <div className="overflow-x-auto">
                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center p-20 gap-4">
                            <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
                            <p className="text-gray-400">Memuat data peserta...</p>
                        </div>
                    ) : error ? (
                        <div className="flex flex-col items-center justify-center p-20 gap-4">
                            <div className="bg-red-500/10 border border-red-500/50 p-6 rounded-xl text-center max-w-md">
                                <p className="text-red-400 font-semibold mb-2">Error Database</p>
                                <p className="text-gray-400 text-sm">{error}</p>
                                <button
                                    onClick={fetchData}
                                    className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm transition-colors"
                                >
                                    Coba Lagi
                                </button>
                            </div>
                        </div>
                    ) : pesertaList.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-20 gap-4">
                            <p className="text-gray-400">Belum ada data pendaftar.</p>
                        </div>
                    ) : (
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead className="bg-[#0f172a] text-gray-400 uppercase font-medium">
                                <tr>
                                    <th className="px-6 py-4">Nama Lengkap</th>
                                    <th className="px-6 py-4">L/P</th>
                                    <th className="px-6 py-4">Cabang</th>
                                    <th className="px-6 py-4">Tingkatan</th>
                                    <th className="px-6 py-4">Tempat, Tgl Lahir</th>
                                    <th className="px-6 py-4">Telepon</th>
                                    <th className="px-6 py-4">Tgl Daftar</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-700">
                                {pesertaList.map((p) => (
                                    <tr key={p.id} className="hover:bg-gray-700/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-white">{p.nama}</td>
                                        <td className="px-6 py-4">{p.jenisKelamin}</td>
                                        <td className="px-6 py-4">
                                            <span className="bg-blue-500/10 text-blue-400 px-2 py-1 rounded text-xs border border-blue-500/20">
                                                {p.cabang}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">{p.jenjangTingkatan}</td>
                                        <td className="px-6 py-4">
                                            {p.tempatLahir}, {new Date(p.tanggalLahir).toLocaleDateString("id-ID")}
                                        </td>
                                        <td className="px-6 py-4 text-gray-300">{p.telepon || "-"}</td>
                                        <td className="px-6 py-4 text-xs text-gray-500">
                                            {new Date(p.createdAt).toLocaleDateString("id-ID")}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
}
