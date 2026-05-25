export interface ItemT {
    id: number;
    name: string;
    image: string;
    status: string;
    gender: string;
    species: string;
    origin: { name: string };
    location: { name: string };
}

export interface ResultT {
    info: {
        count: number;
        pages: number;
        next: string | null;
        prev: string | null;
    };
    results: ItemT[];
}
