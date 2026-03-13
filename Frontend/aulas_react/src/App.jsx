import Cabecalho from "./components/Cabecalho";
import Aula01 from "./components/Aula01";
import Aula02 from "./components/Aula02";
import Aula03 from "./components/Aula03";
import Aula03_Login from "./components/Aula03_Login.jsx";
import Aula04 from "./components/Aula04.jsx";
import Aula04_Filmes from "./components/Aula04_Filmes.jsx";
import Aula04_IMC from "./components/Aula04_IMC.jsx";
import { Aula05 } from "./components/Aula05.jsx";
import Aula06 from "./components/Aula06.jsx";
import Aula6_Placar from "./components/Aula6_Placar.jsx";
import Aula07 from "./components/Aula07.jsx";
import Aula08 from "./components/Aula08.jsx";
import Aula09 from "./components/Aula09.jsx";
import Aula11 from "./components/Aula11.jsx";
import Aula12 from "./components/Aula12.jsx";

import { estilos } from './style/Estilos.jsx';
import Aula07Perfil_Corrigido from "./components/Aula07Perfil_Corrigido.jsx";

const App = () => {
  return (
    <div style={estilos.fundo}>
      <Cabecalho />
      <main style={estilos.conteudo}>
        <h2>Aulas</h2>
        <div style={estilos.lista_aulas}>
          {/* Aqui incluiremos os componentes de aulas */}
          <Aula01 />
          <Aula02 />
          <Aula03 />
          <Aula03_Login />
          <Aula04 />
          <Aula04_Filmes />
          <Aula04_IMC />
          <Aula05 />
          <Aula06 />
          <Aula6_Placar />
          <Aula07 />
          <Aula07Perfil_Corrigido foto="https://i.pinimg.com/736x/47/15/22/4715223819fbddd33250fe9781735fb9.jpg" />
          <Aula07Perfil_Corrigido foto="https://i.pinimg.com/736x/37/9d/a5/379da52b857eb34002a4da23bf40aa2a.jpg" />
          <Aula08 />
          <Aula09 />
          <Aula11 />
          <Aula12 />


        </div>
      </main>
    </div>
  )
}

export default App;