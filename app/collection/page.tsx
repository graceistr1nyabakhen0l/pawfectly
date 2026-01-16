import ShowPortofolio from "./show";
// Kita panggil data dan tipe yang baru saja kita buat tadi
import { arrayCollection, CollectionItem } from "../data/collection";

type PageProps = {
    searchParams: Promise<{
        category?: string;
    }>;
};

export default async function CollectionPage({ searchParams }: PageProps) {
    const { category } = await searchParams;

    // Di sini kita ganti arrayPorto menjadi arrayCollection
    const filteredCollection: CollectionItem[] = category
        ? arrayCollection.filter(
            (item) => item.category.toLowerCase() === category.toLowerCase()
        )
        : arrayCollection;

    return (
        <ShowPortofolio
            // Pastikan nama prop di komponen ShowPortofolio disesuaikan jika perlu
            // Untuk sekarang kita tetap kirim ke 'portofolios' agar tidak merusak file show.tsx
            portofolios={filteredCollection}
            activeCategory={category ?? null}
        />
    );
}