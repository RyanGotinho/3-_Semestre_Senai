import { useState } from "react";

const Aula06_Placar = () => {
    const [ pontosF1, setPontosF1 ] = useState(0)
    const [ pontosF2, setPontosF2 ] = useState(0)
    
    const [ pontosB1, setPontosB1 ] = useState(0)
    const [ pontosB2, setPontosB2 ] = useState(0)
    
    return(
        <div>
            <h1>Placar Eletronico</h1>
            <div>
                <h2>Futebol ⚽</h2>
                <div>
                    <h3>Time 1</h3>
                    <strong>{pontosF1}</strong> <br />
                    <button onClick={() => setPontosF1(pontosF1 + 1)}>+1 ponto</button>
                </div>
                <div>
                    <h3>Time 2</h3>
                    <strong>{pontosF2}</strong> <br />
                    <button onClick={() => setPontosF2(pontosF2 + 1)}>+1 ponto</button>
                </div>
            </div>
                            <hr />
            <div>
                <h2>Basquete 🏀</h2>
                <div>
                    <h3>Time 1</h3>
                    <strong>{pontosB1}</strong> <br />
                    <button onClick={() => setPontosB1(pontosB1 + 1)}>+1 ponto</button>
                    <button onClick={() => setPontosB1(pontosB1 + 2)}>+2 ponto</button>
                    <button onClick={() => setPontosB1(pontosB1 + 3)}>+3 ponto</button>
                </div>
                <div>
                    <h3>Time 2</h3>
                    <strong>{pontosB2}</strong> <br />
                    <button onClick={() => setPontosB2(pontosB2 + 1)}>+1 ponto</button>
                    <button onClick={() => setPontosB2(pontosB2 + 2)}>+2 ponto</button>
                    <button onClick={() => setPontosB2(pontosB2 + 3)}>+3 ponto</button>
                </div>
            </div>
        </div>
    )
}

export default Aula06_Placar