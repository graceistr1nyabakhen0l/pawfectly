import ShowCollection from "./show";
import { arrayCollection, CollectionItem } from "../data/collection";

type PageProps = {
    searchParams: Promise<{
        category?: string;
    }>;
};

export default async function CollectionPage({ searchParams }: PageProps) {
    const { category } = await searchParams;

    // Logika filter tetap sama, hanya variabelnya lebih rapi
    const filteredCollection: CollectionItem[] = category
        ? arrayCollection.filter(
            (item) => item.category.toLowerCase() === category.toLowerCase()
        )
        : arrayCollection;

    return (
        // 2. Gunakan nama komponen ShowCollection
        <ShowCollection
            // 3. Ganti nama prop dari 'portofolios' menjadi 'pets'
            pets={filteredCollection}
            activeCategory={category ?? null}
        />
    );
}