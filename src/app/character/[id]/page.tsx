"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "@/api/api";
import { ItemT } from "@/types/types";
import "./style.css";

const CharacterPage = () => {
    const { id } = useParams();
    const [item, setItem] = useState<ItemT | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            api.get(`/character/${id}`)
                .then((res: any) => {
                    setItem(res.data);
                })
                .finally(() => {
                    setLoading(false);
                });
        }
    }, [id]);

    if (loading) return <h2 className="Loading">Cargando...</h2>;
    if (!item) return <h2 className="Loading">No encontrado</h2>;

    return (
        <div className="DetailPageContainer">
            <button className="BackButton" onClick={() => window.history.back()}>
                ← Volver
            </button>
            <div className="DetailCard">
                <img src={item.image} alt={item.name} />
                <div className="DetailInfo">
                    <h1>{item.name}</h1>
                    <p><span>ID:</span> {item.id}</p>
                    <p><span>Estado:</span> {item.status}</p>
                    <p><span>Especie:</span> {item.species}</p>
                    <p><span>Género:</span> {item.gender}</p>
                    <p><span>Origen:</span> {item.origin.name}</p>
                    <p><span>Ubicación:</span> {item.location.name}</p>
                </div>
            </div>
        </div>
    );
};

export default CharacterPage;
