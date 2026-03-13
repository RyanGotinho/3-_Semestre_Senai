import { estilos } from '../style/Estilos.jsx';
import Aula07_MultiComponentes, { MeuComponenteNomeado, MeuComponenteNomeado2, enderecoServidor } from './Aula07_MultiComponentes.jsx';
import Aula07_Perfil from './Aula07_perfil.jsx';
import Aula07Perfil_Corrigido from './Aula07Perfil_Corrigido.jsx';

const Aula07 = () => {
    return (
        <div style={estilos.cardAula}>
            <h2>Aula 07 -- Importação e exportação de Módulos</h2>
            <h3>Compreendendo Importação e exportação padrão ou nomeada</h3>
            <hr />

            <Aula07_MultiComponentes />
            <MeuComponenteNomeado />
            <MeuComponenteNomeado2 />
            <p>Servidor: {enderecoServidor}</p>
            <Aula07_Perfil />
                        <Aula07Perfil_Corrigido
                            foto="https://i.pinimg.com/736x/47/15/22/4715223819fbddd33250fe9781735fb9.jpg"
                            nome="Kabrinha"
                        />
                        <Aula07Perfil_Corrigido
                            foto="https://i.pinimg.com/736x/37/9d/a5/379da52b857eb34002a4da23bf40aa2a.jpg"
                            nome="Nino"
                        />
        </div>
    );
};

export default Aula07;