export interface CollectionItem {
    id: number;
    name: string;
    image: string;
    description: string;
    category: string;
}

export const arrayCollection: CollectionItem[] = [
    {
        id: 1,
        name: "Mallow - The Cozy Cat",
        image: "https://i.pinimg.com/564x/4d/6a/08/4d6a084043f2951f288ecd362e3d3605.jpg",
        description: "Mallow is the leader of Pawfectly. He loves sleeping in sunbeams and eating tuna treats.",
        category: "cat"
    },
    {
        id: 2,
        name: "Cookie - The Playful Pup",
        image: "https://i.pinimg.com/564x/51/93/81/5193816b67482813589b986e2469956a.jpg",
        description: "A golden retriever mix who never gets tired of playing fetch. He's Mallow's best friend!",
        category: "dog"
    },
    {
        id: 3,
        name: "Luna - The Dreamy Bunny",
        image: "https://i.pinimg.com/564x/0d/1d/1d/0d1d1d6438676d33303666f7f711a141.jpg",
        description: "Luna is very quiet and loves munching on organic carrots in the nursery garden.",
        category: "bunny"
    },
    {
        id: 4,
        name: "Pip - The Tiny Chick",
        image: "https://i.pinimg.com/564x/6c/4f/2e/6c4f2e9d2249e0c96c4a8400032e3d23.jpg",
        description: "Small but loud! Pip loves to chirp melodies to wake everyone up in the morning.",
        category: "bird"
    },
]