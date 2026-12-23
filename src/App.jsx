import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import WorkoutList from './components/WorkoutList';
import WorkoutDetails from './components/WorkoutDetails';
import WorkoutForm from './components/WorkoutForm';
import './App.css';

const initialWorkouts = [
  { id: '1', exerciseType: 'Жим лежачи', sets: 4, reps: 10, weight: 70, date: '2026-12-01' },
  { id: '2', exerciseType: 'Присідання зі штангою', sets: 4, reps: 8, weight: 90, date: '2026-12-02' },
  { id: '3', exerciseType: 'Підтягування', sets: 3, reps: 12, weight: 0, date: '2026-12-03' }
];

function App() {
  const [workouts, setWorkouts] = useState(initialWorkouts);

  const handleAddWorkout = (newWorkout) => {
    const workoutWithId = { ...newWorkout, id: Date.now().toString() };
    setWorkouts((prev) => [workoutWithId, ...prev]);
  };

  const handleUpdateWorkout = (updatedWorkout) => {
    setWorkouts((prev) =>
      prev.map((w) => (w.id === updatedWorkout.id ? updatedWorkout : w))
    );
  };

  const handleDeleteWorkout = (id) => {
    setWorkouts((prev) => prev.filter((w) => w.id !== id));
  };

  return (
    <BrowserRouter>
      <div className="app-container">
        <Header />
        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={
                <WorkoutList
                  workouts={workouts}
                  onDelete={handleDeleteWorkout}
                />
              }
            />
            <Route
              path="/workouts/new"
              element={<WorkoutForm onSave={handleAddWorkout} />}
            />
            <Route
              path="/workouts/:id"
              element={
                <WorkoutDetails
                  workouts={workouts}
                  onUpdate={handleUpdateWorkout}
                  onDelete={handleDeleteWorkout}
                />
              }
            />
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