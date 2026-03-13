import { estilos } from "../style/Estilos";
import { useState } from "react";

const Aula06 = () => {
    // DECLARANDO UMA VARIAVEL DE ESTADO
    const [nome, setNome] = useState("")
    const [cidade, setCidade] = useState("")
    const [telefone, setTelefone] = useState("")
    const [visivel, setVisivel] = useState(false)
    const botaoLimpar = () => {
        setNome("")
        setCidade("")
        setTelefone("")
    }

    return (
        <div style = {estilos.cardAula}>
            <h2>Aula 06 - Estado de um componente</h2>
            <h3>O hook useState adiciona estado a componentes funcionais</h3>
            <hr />

            <input type="text" onChange={(event) => setNome(event.target.value)} value={nome} />
            <input type="text" onChange={(event) => setCidade(event.target.value)} value={cidade} />
            <input type="text" onChange={(event) => setTelefone(event.target.value)} value={telefone} />
            <p>Olá {nome} voce mora em {cidade}</p>
            <button onClick={botaoLimpar}>Limpar</button>

            <button onClick={() => setVisivel(true)}>Mostrar saldo 🔥🥵🫦</button>

            {visivel === false ? <p>R$ ***,**</p> : <p>R$ 1.000,00</p>}

        </div>
    )
}

export default Aula06;