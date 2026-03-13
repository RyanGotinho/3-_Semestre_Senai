import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Areas from "./pages/Areas";
import Treinamentos from "./pages/Treinamentos";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Dashboard />} />
        <Route path="/areas" element={<Areas />} />
        <Route path="/treinamentos" element={<Treinamentos />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;


// import Treinamento from "./components/Treinamento.jsx";

// import { estilos } from './style/Estilos.jsx';

// const App = () => {
//   return (
//     <div style={estilos.fundo}>
//       <main style={estilos.conteudo}>
//         <h2></h2>
//         <div style={estilos.lista_aulas}>
//           {/* Aqui incluiremos os componentes de aulas */}
//           <Treinamento />
//         </div>
//       </main>
//     </div>
//   )
// }

// export default App;