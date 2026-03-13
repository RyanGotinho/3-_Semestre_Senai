import { Link } from 'react-router-dom';
import Treinamento from '../components/Treinamento.jsx';

export default function Treinamentos() {
  return (
    <div>
      <Link to="/">← Voltar</Link>
      <Treinamento />
    </div>
  );
}
