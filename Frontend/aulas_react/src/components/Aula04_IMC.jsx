const Aula04_IMC = ({nome, peso, altura}) => {

    // let nome = "Helena";
    // let peso = 60;
    // let altura = 1.65;
    let imc = peso / (altura * altura);

    return (
        <div>
            <h3>Calculadora de IMC</h3>
            <p>Olá {nome}</p>
            <p>Peso: {peso}kg</p>
            <p>Altura: {altura}m</p>
            <p>IMC: {imc.toFixed(2)}kg/m²</p>
            <hr />
        </div>
    )
}

export default Aula04_IMC;