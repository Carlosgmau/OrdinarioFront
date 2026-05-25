//Etsa parte no se utiliza solo para poner favoritos, pero no lo pide en el enunciado

"use client";
import { createContext, useContext, useState } from "react";
import { ItemT } from "@/types/types";

type ListaContextT = {
    favoritos: ItemT[];
    addFavorito: (item: ItemT) => void;
    removeFavorito: (id: string | number) => void;
};

const ListaContext = createContext<ListaContextT>({
    favoritos: [],
    addFavorito: () => {},
    removeFavorito: () => {},
});

export const FavsProvider = ({ children }: { children: React.ReactNode }) => {
    const [favoritos, setFavoritos] = useState<ItemT[]>([]);

    const addFavorito = (item: ItemT) => {
        setFavoritos((prev) => [...prev, item]);
    };

    const removeFavorito = (id: string | number) => {
        setFavoritos((prev) => prev.filter((f) => f.id !== id));
    };

    return (
        <ListaContext.Provider value={{ favoritos, addFavorito, removeFavorito }}>
            {children}
        </ListaContext.Provider>
    );
};

export const useList = () => useContext(ListaContext);