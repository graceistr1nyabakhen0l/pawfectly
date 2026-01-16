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
        image: "/cat.jpg",
        description: "Mallow is the leader of Pawfectly. He loves sleeping in sunbeams and eating tuna treats.",
        category: "CAT"
    },
    {
        id: 2,
        name: "Cookie - The Playful Pup",
        image: "/dog.jpg",
        description: "A golden retriever mix who never gets tired of playing fetch. He's Mallow's best friend!",
        category: "DOG"
    },
    {
        id: 3,
        name: "Luna - The Dreamy Bunny",
        image: "/rabbit.jpg",
        description: "Luna is very quiet and loves munching on organic carrots in the nursery garden.",
        category: "BUNNY"
    },
    {
        id: 4,
        name: "Pip - The Tiny Chick",
        image: "/chick.jpg",
        description: "Small but loud! Pip loves to chirp melodies to wake everyone up in the morning.",
        category: "CHICK"
    },
]