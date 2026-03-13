import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <nav>
        <ul>
          <li><Link to="/areas">Áreas</Link></li>
          <li><Link to="/treinamentos">Treinamentos</Link></li>
        </ul>
      </nav>
    </div>
  );
}
