import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import WorkoutList from './components/WorkoutList';
import WorkoutDetails from './components/WorkoutDetails';
import WorkoutForm from './components/WorkoutForm';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<WorkoutList />} />
            <Route path="/workouts/new" element={<WorkoutForm />} />
            <Route path="/workouts/:id" element={<WorkoutDetails />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>© 2026 Пономарь Нікіта (КІУКІ-24-4)</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
