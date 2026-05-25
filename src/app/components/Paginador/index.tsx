import "./styles.css";

const Paginador = ({ next, prev, page, totalPages, setPage }: {
    next: boolean;
    prev: boolean;
    page: number;
    totalPages: number;
    setPage: (page: number) => void;
}) => {
    const primeras = [1, 2, 3];
    const ultimas = [totalPages - 2, totalPages - 1, totalPages];
    const todas = Array.from(new Set([...primeras, page, ...ultimas]))
        .filter(p => p >= 1 && p <= totalPages)
        .sort((a, b) => a - b);

    return (
        <div className="PaginadorContainer">
            {prev && (
                <div className="ArrowContainer" onClick={() => setPage(page - 1)}>
                    <p>{"<"}</p>
                </div>
            )}
            {todas.map((p) => (
                <div
                    key={p}
                    className={`PageNumber ${p === page ? "PageActive" : ""}`}
                    onClick={() => setPage(p)}
                >
                    {p}
                </div>
            ))}
            {next && (
                <div className="ArrowContainer" onClick={() => setPage(page + 1)}>
                    <p>{">"}</p>
                </div>
            )}
        </div>
    );
};

export default Paginador;