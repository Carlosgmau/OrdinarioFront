"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "@/api/api";
import { ItemT } from "@/types/types";
import ItemDetail from "../../components/ItemDetail";
import "./style.css";

const DetailPage = () => {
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
            <ItemDetail item={item} />
        </div>
    );
};

export default DetailPage;