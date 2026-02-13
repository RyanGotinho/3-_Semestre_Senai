import logoReact from '../assets/react.svg';
import '../style/Cabecalho.css'

const Cabecalho = () => {
    return (
        <header className='Cabecalho'>
            <img src={logoReact} alt="" />
            <div>
                <h1>SENAI - Desenvolvimento de Sistemas</h1>
                <p>Aulas de Front-end</p>
            </div>
            <img src="https://i.pinimg.com/736x/f6/ba/d0/f6bad055212846a03e99b899441a1f23.jpg" alt="" />
        </header>
    )
}

export default Cabecalho;