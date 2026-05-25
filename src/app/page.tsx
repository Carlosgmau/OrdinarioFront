"use client";
import { useEffect, useState } from "react";
import api from "@/api/api";
import { ItemT, ResultT } from "@/types/types";
import ItemCard from "./components/ItemCard";
import Paginador from "./components/Paginador";
import Filtros from "./components/Filtros";
import "./styles.css";

const HomePage = () => {
    const [result, setResult] = useState<ResultT | null>(null);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [finalSearch, setFinalSearch] = useState("");
    const [status, setStatus] = useState("");
    const [gender, setGender] = useState("");

    const fetchItems = () => {
        setLoading(true);
        let url = `/character?page=${page}`;
        if (finalSearch.trim()) url += `&name=${finalSearch}`;
        if (status) url += `&status=${status}`;
        if (gender) url += `&gender=${gender}`;

        api.get(url)
            .then((res: any) => {
                setResult(res.data);
            })
            .catch(() => {
                setResult(null);
            })
            .finally(() => {
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchItems();
    }, [page, finalSearch, status, gender]);

    const handleBuscar = () => {
        setPage(1);
        setFinalSearch(search);
    };

    const handleStatusChange = (value: string) => {
        setPage(1);
        setStatus(value);
    };

    const handleGenderChange = (value: string) => {
        setPage(1);
        setGender(value);
    };

    if (loading) return <h2 className="Loading">Cargando...</h2>;

    return (
        <div className="HomeContainer">
            <Filtros
                status={status}
                gender={gender}
                onStatusChange={handleStatusChange}
                onGenderChange={handleGenderChange}
            />
            <div className="SearchContainer">
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") handleBuscar(); }}
                    placeholder="Buscar por nombre..."
                />
                <button onClick={handleBuscar}>Buscar</button>
            </div>

            {!result && <h3 className="NoResults">No se encontraron resultados</h3>}

            <div className="ItemGrid">
                {result?.results.slice(0, 20).map((item) => (
                    <ItemCard key={item.id} item={item} />
                ))}
            </div>

            {result && (
                <Paginador
                    next={!!result.info.next}
                    prev={!!result.info.prev}
                    page={page}
                    totalPages={result.info.pages}
                    setPage={setPage}
                />
            )}
        </div>
    );
};

export default HomePage;