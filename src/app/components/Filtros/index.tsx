import "./styles.css";

const estados = ["", "Dead", "Alive", "unknown"];
const generos = ["", "Female", "Male", "Genderless", "unknown"];

const Filtros = ({ status, gender, onStatusChange, onGenderChange }: {
    status: string;
    gender: string;
    onStatusChange: (value: string) => void;
    onGenderChange: (value: string) => void;
}) => {
    const nextStatus = () => {
        const index = estados.indexOf(status);
        onStatusChange(estados[(index + 1) % estados.length]);
    };

    const nextGender = () => {
        const index = generos.indexOf(gender);
        onGenderChange(generos[(index + 1) % generos.length]);
    };

    return (
        <div className="FiltrosContainer">
            <button className="FiltroBtn" onClick={nextStatus}>
                Estado: {status || "Todos"}
            </button>
            <button className="FiltroBtn" onClick={nextGender}>
                Género: {gender || "Todos"}
            </button>
        </div>
    );
};

export default Filtros;
