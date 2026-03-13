import { useState, useEffect, use } from "react"
import { estilos } from "../style/Estilos"



const Aula10 = () => {
    const [contador, setContador] = useState(0)
    useEffect(() => {}, [contador])



    return (
        <div style={estilos.cardAula}>
            <h2>Aula 10 - useEffect e localStorage</h2>
            <h3>Conhecendo a Hook useEffect e aprendendo a armazenar dados localmente</h3>
            <hr />


            <p>Você clicou {contador} vezes</p>
            <button onClick={() => setContador(contador + 1)} >Clique aqui</button>
        </div>
    )
}


export default Aula10