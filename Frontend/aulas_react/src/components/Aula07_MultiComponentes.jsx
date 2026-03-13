const Aula07_MultiComponentes = () => {
    return (
        <div>
            <p>Meu componente padrão</p>
        </div>
    )
}

const MeuComponenteNomeado = () => {
    return (
        <p>Meu componente nomeado 1</p>
    )
}

const MeuComponenteNomeado2 = () => {
    return (
        <p>Meu componente nomeado 2</p>
    )
}

const enderecoServidor = "localhost";

// EXPORTANDO COMPONENTES E VARIAVEIS NOMEADAS
export { MeuComponenteNomeado, MeuComponenteNomeado2, enderecoServidor }

// EXPORTANDO COMPONENTE PADRÃO
export default Aula07_MultiComponentes;