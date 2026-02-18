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
            <div className="min-h-screen bg-[#f0ebf8] flex flex-col items-center p-4">
                <div className="w-full max-w-[640px] mt-8 bg-white rounded-lg shadow-sm overflow-hidden border-t-8 border-[#673ab7]">
                    <div className="p-6">
                        <h1 className="text-3xl font-bold text-slate-900 mb-4">Formulir Pendaftaran Peserta EKT</h1>
                        <p className="mb-6 text-slate-900">Jawaban Anda telah direkam.</p>
                        <button
                            onClick={() => setSubmitted(false)}
                            className="text-blue-600 hover:underline text-sm"
                        >
                            Kirim jawaban lain
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#f0ebf8] flex flex-col items-center p-4 pb-20 font-sans text-[#202124]">
            {/* Header Banner */}
            <div className="w-full max-w-[640px] mt-4 rounded-lg overflow-hidden shadow-sm aspect-[4/1] bg-[#673ab7] flex items-center justify-center text-white text-3xl font-bold">
                EKT INTI SARI ILMU (ISI)
            </div>

            <div className="w-full max-w-[640px] mt-4 flex flex-col gap-4">
                {/* Title Card */}
                <div className="bg-white rounded-lg shadow-sm border-t-8 border-[#673ab7] p-6">
                    <h1 className="text-3xl font-normal leading-tight">Formulir Pendaftaran Peserta EKT</h1>
                    <p className="mt-4 text-sm">Panitia EKT Pusat Periode 2025 - 2026</p>
                    <div className="border-t border-gray-200 mt-4 pt-4 text-sm text-[#d93025]">
                        * Menunjukkan pertanyaan yang wajib diisi
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    {/* Nama */}
                    <QuestionCard label="Nama Lengkap" required>
                        <input
                            type="text"
                            name="nama"
                            required
                            placeholder="Jawaban Anda"
                            className="w-full border-b border-gray-300 focus:border-[#673ab7] focus:border-b-2 outline-none py-2 transition-all"
                            onChange={handleChange}
                            value={formData.nama}
                        />
                    </QuestionCard>

                    {/* L/P */}
                    <QuestionCard label="L/P" description="Jenis kelamin laki-laki (L) atau Perempuan (P)" required>
                        <select
                            name="jenisKelamin"
                            required
                            className="w-full max-w-[200px] border border-gray-300 rounded p-3 outline-none focus:border-[#673ab7]"
                            onChange={handleChange}
                            value={formData.jenisKelamin}
                        >
                            <option value="">Pilih</option>
                            <option value="L">L</option>
                            <option value="P">P</option>
                        </select>
                    </QuestionCard>

                    {/* Tempat Lahir */}
                    <QuestionCard label="Tempat Lahir" required>
                        <input
                            type="text"
                            name="tempatLahir"
                            required
                            placeholder="Jawaban Anda"
                            className="w-full border-b border-gray-300 focus:border-[#673ab7] focus:border-b-2 outline-none py-2 transition-all"
                            onChange={handleChange}
                            value={formData.tempatLahir}
                        />
                    </QuestionCard>

                    {/* Tanggal Lahir */}
                    <QuestionCard label="Tanggal Lahir" required>
                        <input
                            type="date"
                            name="tanggalLahir"
                            required
                            className="border border-gray-300 rounded p-3 outline-none focus:border-[#673ab7]"
                            onChange={handleChange}
                            value={formData.tanggalLahir}
                        />
                    </QuestionCard>

                    {/* Cabang */}
                    <QuestionCard label="CABANG" required>
                        <select
                            name="cabang"
                            required
                            className="w-full max-w-[300px] border border-gray-300 rounded p-3 outline-none focus:border-[#673ab7]"
                            onChange={handleChange}
                            value={formData.cabang}
                        >
                            <option value="">Pilih</option>
                            {CABANG_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>{opt}</option>
                            ))}
                        </select>
                    </QuestionCard>

                    {/* Jenjang Tingkatan */}
                    <QuestionCard label="JENJANG TINGKATAN" description="Pilih salah satu sesuai jenjang tingkatan" required>
                        <select
                            name="jenjangTingkatan"
                            required
                            className="w-full max-w-[400px] border border-gray-300 rounded p-3 outline-none focus:border-[#673ab7]"
                            onChange={handleChange}
                            value={formData.jenjangTingkatan}
                        >
                            <option value="">Pilih</option>
                            {TINGKATAN_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>{opt}</option>
                            ))}
                        </select>
                    </QuestionCard>

                    {/* Alamat */}
                    <QuestionCard label="Alamat">
                        <textarea
                            name="alamat"
                            placeholder="Jawaban Anda"
                            rows={3}
                            className="w-full border-b border-gray-300 focus:border-[#673ab7] focus:border-b-2 outline-none py-2 transition-all resize-none"
                            onChange={handleChange}
                            value={formData.alamat}
                        />
                    </QuestionCard>

                    {/* Telepon */}
                    <QuestionCard label="No. Telepon/WA">
                        <input
                            type="text"
                            name="telepon"
                            placeholder="Jawaban Anda"
                            className="w-full border-b border-gray-300 focus:border-[#673ab7] focus:border-b-2 outline-none py-2 transition-all"
                            onChange={handleChange}
                            value={formData.telepon}
                        />
                    </QuestionCard>

                    {/* Submit Button */}
                    <div className="flex justify-between items-center mt-2">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="bg-[#673ab7] text-white font-medium py-2 px-6 rounded hover:bg-[#5e35b1] transition-colors disabled:opacity-50"
                        >
                            {isSubmitting ? "Mengirim..." : "Kirim"}
                        </button>
                        <button
                            type="reset"
                            onClick={() => setFormData({ nama: "", jenisKelamin: "", tempatLahir: "", tanggalLahir: "", cabang: "", jenjangTingkatan: "", alamat: "", telepon: "" })}
                            className="text-[#673ab7] text-sm font-medium hover:bg-[#673ab7]/5 py-2 px-4 rounded"
                        >
                            Kosongkan formulir
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function QuestionCard({ label, description, required, children }: { label: string, description?: string, required?: boolean, children: React.ReactNode }) {
    return (
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <div className="mb-4">
                <label className="text-base font-normal tracking-wide">
                    {label} {required && <span className="text-[#d93025]">*</span>}
                </label>
                {description && <p className="text-sm text-gray-600 mt-1 italic">{description}</p>}
            </div>
            {children}
        </div>
    );
}
