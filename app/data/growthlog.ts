export interface BlogItem {
    id: number;
    title: string;
    slug: string; // Ini untuk alamat URL ceritanya
    date: string;
    excerpt: string; // Ringkasan cerita
    content: string; // Isi lengkap cerita
    image: string;
    author: string;
}

export const arrayBlog: BlogItem[] = [
    {
        id: 1,
        title: "Mallow's First Jump!",
        slug: "mallows-first-jump",
        date: "May 10, 2024",
        excerpt: "Today was a big day! Mallow finally gathered enough courage to jump onto the sofa.",
        content: "It took ten minutes of wiggling his tail and staring intensely at the cushion, but he did it! Mallow is officially the king of the living room now. We celebrated with some extra tuna treats.",
        image: "/cat2.jpg",
        author: "Grace"
    },
    {
        id: 2,
        title: "Cookie Met a Butterfly",
        slug: "cookie-met-a-butterfly",
        date: "May 12, 2024",
        excerpt: "A blue butterfly visited the garden today, and Cookie had the most confused face.",
        content: "Cookie tried to catch it but ended up sneezing because the butterfly landed right on his nose! It was the cutest moment ever. He spent the rest of the afternoon chasing shadows.",
        image: "/dog2.jpg",
        author: "Grace"
    }
];