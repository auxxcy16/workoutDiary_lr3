import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <h1>Щоденник фітнес-тренувань</h1>
      <nav>
        <Link to="/">Історія тренувань</Link>
        <Link to="/workouts/new">Додати тренування</Link>
      </nav>
    </header>
  );
}

export default Header;