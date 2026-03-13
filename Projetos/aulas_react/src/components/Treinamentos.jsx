import { useState } from "react";

function Treinamentos() {

    const [treinamentos, setTreinamentos] = useState([]);
    const [nome, setNome] = useState("");

    function adicionarTreinamento() {

        const novo = {
            id: Date.now(),
            nome: nome
        };

        setTreinamentos([...treinamentos, novo]);
        setNome("");
    }

    return (

        <div>

            <h1>Treinamentos</h1>

            <input
                placeholder="Nome do treinamento"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
            />

            <button onClick={adicionarTreinamento}>
                Criar treinamento
            </button>

            <ul>
                {treinamentos.map((t) => (
                    <li key={t.id}>{t.nome}</li>
                ))}
            </ul>

        </div>

    );
}

export default Treinamentos;