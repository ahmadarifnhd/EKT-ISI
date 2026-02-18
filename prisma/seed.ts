import { PrismaClient } from "@prisma/client";
import "dotenv/config";

const prisma = new PrismaClient();

async function main() {
    await prisma.peserta.createMany({
        data: [
            {
                nama: "AHMAD FAUZI",
                jenisKelamin: "L",
                tempatLahir: "NGANJUK",
                tanggalLahir: new Date("2005-05-15"),
                cabang: "01 NGANJUK",
                jenjangTingkatan: "PD (Putih dasar)",
                alamat: "Jl. Merdeka No. 12, Nganjuk",
                telepon: "081234567890",
            },
            {
                nama: "SITI AMINAH",
                jenisKelamin: "P",
                tempatLahir: "KEDIRI",
                tanggalLahir: new Date("2007-08-20"),
                cabang: "02 KEDIRI",
                jenjangTingkatan: "PTB (Putih tanpa bintang)",
                alamat: "Perum Asri Blok C, Kediri",
                telepon: "085678901234",
            },
        ],
    });
    console.log("Seed data created successfully");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
