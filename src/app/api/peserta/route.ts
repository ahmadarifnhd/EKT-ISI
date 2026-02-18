import { NextResponse } from "next/server";
import prisma from "@/libs/prisma";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { nama, jenisKelamin, tempatLahir, tanggalLahir, cabang, jenjangTingkatan, alamat, telepon } = body;

        const peserta = await prisma.peserta.create({
            data: {
                nama,
                jenisKelamin,
                tempatLahir,
                tanggalLahir: new Date(tanggalLahir),
                cabang,
                jenjangTingkatan,
                alamat,
                telepon,
            },
        });

        return NextResponse.json(peserta);
    } catch (error: any) {
        console.error("Error creating peserta:", error);
        // Log more details if possible
        if (error.message) console.error("Error Message:", error.message);
        if (error.stack) console.error("Error Stack:", error.stack);
        return NextResponse.json({ error: "Internal Server Error", details: error.message }, { status: 500 });
    }
}

export async function GET() {
    try {
        const peserta = await prisma.peserta.findMany({
            orderBy: { createdAt: "desc" },
        });
        return NextResponse.json(peserta);
    } catch (error) {
        console.error("Error fetching peserta:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
