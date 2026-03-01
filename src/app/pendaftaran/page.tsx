"use client";

import { useState } from "react";
import Image from "next/image";

const CABANG_OPTIONS = [
    "01 NGANJUK", "02 KEDIRI", "03 PROBOLINGGO", "BAGOR", "BANYAKAN", "DRINGU",
    "GRESIK", "GROGOL", "KEDOPOK", "KEP. BALI", "KEP. BANGIL", "KEP. KALIMANTAN",
    "KEP. MOJOKERTO", "KEP. PASURUAN", "KEP. SUMBERASIH", "LENGKONG", "NGANCAR",
    "NGRONGGOT", "PURWOASRI", "TANJUNG ANOM", "TAROKAN"
];

const TINGKATAN_OPTIONS = [
    "PTB (Putih tanpa bintang)",
    "PD (Putih dasar)",
    "PCH TB (Putih cleret hitam tanpa bintang)",
    "PCH B1 (Putih cleret hitam bintang satu)",
    "PCH B2 (Putih cleret hitam bintang dua)",
    "PCH B3 (Putih cleret hitam bintang tiga)",
    "H TB (Hitam tanpa bintang)",
    "H B1 (Hitam bintang satu)",
    "H B2 (Hitam bintang dua)",
    "H B3 (Hitam bintang tiga)",
    "HCM TB (Hitam cleret merah tanpa bintang)"
];

export default function PendaftaranPage() {
    const [formData, setFormData] = useState({
        nama: "",
        jenisKelamin: "",
        tempatLahir: "",
        tanggalLahir: "",
        cabang: "",
        jenjangTingkatan: "",
        alamat: "",
        telepon: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const res = await fetch("/api/peserta", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            if (res.ok) {
                setSubmitted(true);
            } else {
                alert("Gagal mengirim data. Silakan coba lagi.");
            }
        } catch (error) {
            console.error(error);
            alert("Terjadi kesalahan sistem.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (submitted) {
        return (
            <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 font-sans">
                <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
                            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                        </div>
                        <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">Pendaftaran Berhasil!</h1>
                        <p className="text-blue-100 font-medium">Terima kasih, formulir Anda telah kami terima.</p>
                    </div>
                    <div className="p-6 text-center bg-gray-50 border-t border-gray-100">
                        <button
                            onClick={() => setSubmitted(false)}
                            className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-800 transition-colors"
                        >
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                            Kirim Jawaban Lain
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-3xl mx-auto space-y-8">
                {/* Header Card */}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 sm:p-10 text-center relative overflow-hidden">
                        {/* Decorative background elements */}
                        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
                        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>

                        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight relative z-10">
                            EKT INTI SARI ILMU (ISI)
                        </h1>
                        <p className="mt-3 text-blue-100 text-lg relative z-10 font-medium">
                            Formulir Pendaftaran Peserta
                        </p>
                    </div>
                    <div className="p-6 sm:p-10 bg-white">
                        <p className="text-gray-600 text-base leading-relaxed">
                            Selamat datang di portal pendaftaran EKT Pusat Periode 2025 - 2026. Silakan lengkapi data diri Anda dengan teliti pada formulir di bawah ini.
                        </p>
                        <div className="mt-5 flex items-start sm:items-center text-sm font-medium text-amber-700 bg-amber-50 p-4 rounded-xl border border-amber-100">
                            <svg className="w-5 h-5 mr-3 mt-0.5 sm:mt-0 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            <span>Tanda asterisk (<span className="text-red-500 font-bold">*</span>) menunjukkan kolom pertanyaan yang wajib diisi.</span>
                        </div>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Nama */}
                    <QuestionCard label="Nama Lengkap" required>
                        <input
                            type="text"
                            name="nama"
                            required
                            placeholder="Masukkan nama lengkap Anda sesuai identitas"
                            className="w-full border border-gray-300 rounded-xl p-4 text-gray-800 outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-gray-50/50 focus:bg-white"
                            onChange={handleChange}
                            value={formData.nama}
                        />
                    </QuestionCard>

                    {/* L/P */}
                    <QuestionCard label="Jenis Kelamin" required>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all flex-1 ${formData.jenisKelamin === 'L' ? 'border-blue-500 bg-blue-50 text-blue-800 font-bold shadow-sm' : 'border-gray-200 bg-gray-50/50 hover:bg-gray-100 text-gray-700 font-medium'}`}>
                                <input type="radio" name="jenisKelamin" value="L" checked={formData.jenisKelamin === 'L'} onChange={handleChange} className="w-5 h-5 text-blue-600 focus:ring-blue-500 border-gray-300 mr-3" required />
                                Laki-laki
                            </label>
                            <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all flex-1 ${formData.jenisKelamin === 'P' ? 'border-pink-500 bg-pink-50 text-pink-800 font-bold shadow-sm' : 'border-gray-200 bg-gray-50/50 hover:bg-gray-100 text-gray-700 font-medium'}`}>
                                <input type="radio" name="jenisKelamin" value="P" checked={formData.jenisKelamin === 'P'} onChange={handleChange} className="w-5 h-5 text-pink-600 focus:ring-pink-500 border-gray-300 mr-3" required />
                                Perempuan
                            </label>
                        </div>
                    </QuestionCard>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Tempat Lahir */}
                        <QuestionCard label="Tempat Lahir" required className="!mb-0">
                            <input
                                type="text"
                                name="tempatLahir"
                                required
                                placeholder="Kota kelahiran"
                                className="w-full border border-gray-300 rounded-xl p-4 text-gray-800 outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-gray-50/50 focus:bg-white"
                                onChange={handleChange}
                                value={formData.tempatLahir}
                            />
                        </QuestionCard>

                        {/* Tanggal Lahir */}
                        <QuestionCard label="Tanggal Lahir" required className="!mb-0">
                            <input
                                type="date"
                                name="tanggalLahir"
                                required
                                className="w-full border border-gray-300 rounded-xl p-4 text-gray-800 outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-gray-50/50 focus:bg-white font-sans"
                                onChange={handleChange}
                                value={formData.tanggalLahir}
                            />
                        </QuestionCard>
                    </div>

                    {/* Cabang */}
                    <QuestionCard label="Cabang Kota" description="Pilih lokasi cabang tempat Anda mendaftar." required>
                        <div className="relative">
                            <select
                                name="cabang"
                                required
                                className={`w-full appearance-none border rounded-xl p-4 pr-12 outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium ${formData.cabang ? 'bg-white border-blue-200 text-gray-800' : 'bg-gray-50/50 border-gray-300 text-gray-500'}`}
                                onChange={handleChange}
                                value={formData.cabang}
                            >
                                <option value="" disabled>Pilih cabang terdekat...</option>
                                {CABANG_OPTIONS.map((opt) => (
                                    <option key={opt} value={opt}>{opt}</option>
                                ))}
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4"></path></svg>
                            </div>
                        </div>
                    </QuestionCard>

                    {/* Jenjang Tingkatan */}
                    <QuestionCard label="Jenjang Tingkatan Saat Ini" description="Pilih salah satu sesuai jenjang tingkatan Anda sekarang." required>
                        <div className="relative">
                            <select
                                name="jenjangTingkatan"
                                required
                                className={`w-full appearance-none border rounded-xl p-4 pr-12 outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium ${formData.jenjangTingkatan ? 'bg-white border-blue-200 text-gray-800' : 'bg-gray-50/50 border-gray-300 text-gray-500'}`}
                                onChange={handleChange}
                                value={formData.jenjangTingkatan}
                            >
                                <option value="" disabled>Pilih jenjang tingkatan...</option>
                                {TINGKATAN_OPTIONS.map((opt) => (
                                    <option key={opt} value={opt}>{opt}</option>
                                ))}
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4"></path></svg>
                            </div>
                        </div>
                    </QuestionCard>

                    {/* Alamat */}
                    <QuestionCard label="Alamat Domisili Lengkap">
                        <textarea
                            name="alamat"
                            placeholder="Tuliskan alamat lengkap (Jalan, No. Rumah, RT/RW, Desa/Kelurahan, Kecamatan, Kode Pos)"
                            rows={3}
                            className="w-full border border-gray-300 rounded-xl p-4 text-gray-800 outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-gray-50/50 focus:bg-white resize-y"
                            onChange={handleChange}
                            value={formData.alamat}
                        />
                    </QuestionCard>

                    {/* Telepon */}
                    <QuestionCard label="Nomor WhatsApp / Telepon Aktif">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                            </div>
                            <input
                                type="tel"
                                name="telepon"
                                placeholder="Contoh: 081234567890"
                                className="w-full border border-gray-300 rounded-xl py-4 pr-4 pl-12 text-gray-800 outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-gray-50/50 focus:bg-white font-medium tracking-wide"
                                onChange={handleChange}
                                value={formData.telepon}
                            />
                        </div>
                    </QuestionCard>

                    {/* Submit Button */}
                    <div className="flex flex-col-reverse sm:flex-row justify-end items-center gap-4 pt-6 pb-4">
                        <button
                            type="reset"
                            onClick={() => setFormData({ nama: "", jenisKelamin: "", tempatLahir: "", tanggalLahir: "", cabang: "", jenjangTingkatan: "", alamat: "", telepon: "" })}
                            className="w-full sm:w-auto px-6 py-3.5 text-gray-600 font-bold hover:bg-gray-200 rounded-xl transition-all"
                        >
                            Reset Form
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full sm:w-auto px-10 py-3.5 bg-blue-600 text-white font-bold text-lg rounded-xl shadow-lg shadow-blue-600/30 hover:bg-blue-700 hover:shadow-xl hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition-all disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex justify-center items-center"
                        >
                            {isSubmitting ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Memproses...
                                </>
                            ) : "Kirim Pendaftaran"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function QuestionCard({ label, description, required, children, className = "" }: { label: string, description?: string, required?: boolean, children: React.ReactNode, className?: string }) {
    return (
        <div className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 hover:shadow-md transition-shadow group ${className}`}>
            <div className="mb-5">
                <label className="text-lg font-bold text-gray-800 flex items-center group-hover:text-blue-700 transition-colors">
                    {label}
                    {required && <span className="text-red-500 ml-1.5 text-xl leading-none">*</span>}
                </label>
                {description && <p className="text-sm text-gray-500 mt-1.5 font-medium">{description}</p>}
            </div>
            {children}
        </div>
    );
}
