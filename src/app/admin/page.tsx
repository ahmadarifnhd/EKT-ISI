"use client";

import { useEffect, useState, useRef } from "react";
import { Download, FileDown, FileSpreadsheet, Loader2, RefreshCcw, LogOut } from "lucide-react";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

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
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loginError, setLoginError] = useState("");

    const [pesertaList, setPesertaList] = useState<Peserta[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const tableRef = useRef<HTMLDivElement>(null);

    // Cek status login dari session storage saat pertama dimuat
    useEffect(() => {
        const auth = sessionStorage.getItem("adminAuth");
        if (auth === "true") {
            setIsLoggedIn(true);
        }
    }, []);

    // Fetch data hanya ketika sudah login
    useEffect(() => {
        if (isLoggedIn) {
            fetchData();
        }
    }, [isLoggedIn]);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Username dan Password statis untuk sekarang
        if (username === "admin" && password === "admin123") {
            setIsLoggedIn(true);
            sessionStorage.setItem("adminAuth", "true");
            setLoginError("");
        } else {
            setLoginError("Username atau password salah!");
        }
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        sessionStorage.removeItem("adminAuth");
        setUsername("");
        setPassword("");
        setPesertaList([]);
    };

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

    const exportToExcel = () => {
        const worksheet = XLSX.utils.json_to_sheet(
            pesertaList.map((p, index) => ({
                "No.": index + 1,
                "Nama Pendaftar": p.nama,
                "L/P": p.jenisKelamin,
                "Tempat Lahir": p.tempatLahir,
                "Tanggal Lahir": new Date(p.tanggalLahir).toLocaleDateString("id-ID"),
                "Cabang": p.cabang,
                "Jenjang Tingkatan": p.jenjangTingkatan,
                "Alamat Lengkap": p.alamat || "-",
                "Telepon / WA": p.telepon || "-",
                "Tgl Daftar": new Date(p.createdAt).toLocaleDateString("id-ID"),
                "Waktu Daftar": new Date(p.createdAt).toLocaleTimeString("id-ID"),
            }))
        );

        // Atur lebar otomatis tiap kolom (minimalist style)
        const colWidths = [
            { wch: 5 },   // No
            { wch: 30 },  // Nama
            { wch: 5 },   // L/P
            { wch: 20 },  // Tempat Lahir
            { wch: 15 },  // Tanggal Lahir
            { wch: 25 },  // Cabang
            { wch: 35 },  // Tingkatan
            { wch: 40 },  // Alamat
            { wch: 15 },  // Telepon
            { wch: 15 },  // Tgl Daftar
            { wch: 15 },  // Waktu Daftar
        ];
        worksheet["!cols"] = colWidths;

        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Data Peserta");
        XLSX.writeFile(workbook, "Data_Peserta_EKT.xlsx");
    };

    const exportToPDF = () => {
        const doc = new jsPDF("l", "pt", "a4"); // Cetak mendatar (landscape)

        // Judul Dokumen
        doc.setFontSize(16);
        doc.setFont("helvetica", "bold");
        doc.text("Data Rekap Pendaftaran Peserta EKT", 40, 40);

        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.text(`Dicetak pada: ${new Date().toLocaleString("id-ID")}`, 40, 55);

        // Data barisan dan atribut kolom tabel
        const tableColumn = ["No", "Nama Lengkap", "L/P", "Tempat/Tgl Lahir", "Cabang Kota", "Jenjang Tingkatan", "Telepon/WA"];
        const tableRows = pesertaList.map((p, index) => [
            index + 1,
            p.nama,
            p.jenisKelamin,
            `${p.tempatLahir}, ${new Date(p.tanggalLahir).toLocaleDateString("id-ID")}`,
            p.cabang,
            p.jenjangTingkatan,
            p.telepon || "-"
        ]);

        autoTable(doc, {
            head: [tableColumn],
            body: tableRows,
            startY: 70,
            theme: "grid",
            headStyles: { fillColor: [41, 128, 185], textColor: 255, fontStyle: "bold" },
            alternateRowStyles: { fillColor: [240, 248, 255] },
            styles: { fontSize: 9, cellPadding: 4, textColor: [44, 62, 80] },
            margin: { top: 70, bottom: 40 },
        });

        doc.save("Data_Peserta_EKT.pdf");
    };

    if (!isLoggedIn) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-[#0f172a] p-4 text-gray-200">
                <div className="bg-[#1e293b] p-8 rounded-xl border border-gray-700 w-full max-w-md shadow-2xl">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-white mb-2">Login Admin</h2>
                        <p className="text-sm text-gray-400">Masuk untuk melihat data pendaftar</p>
                    </div>

                    {loginError && (
                        <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-lg mb-6 text-sm flex items-center justify-center">
                            {loginError}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-5">
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-300">Username</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-[#0f172a] border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                placeholder="Masukkan username admin"
                                required
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-300">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-[#0f172a] border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                placeholder="Masukkan password"
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-lg hover:shadow-blue-500/25 transition-all outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#1e293b] mt-2"
                        >
                            Masuk ke Dashboard
                        </button>
                    </form>
                </div>
            </div>
        );
    }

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
                        className="flex items-center gap-2 p-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-white transition-colors border border-gray-700"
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

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 ml-auto md:ml-4 bg-[#1e293b] hover:bg-gray-800 text-red-500 px-4 py-2 rounded-lg transition-colors border border-red-500/30 shadow-sm"
                    >
                        <LogOut size={20} />
                        <span>Keluar</span>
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

