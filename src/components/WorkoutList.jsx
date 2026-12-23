import { useState } from 'react';
import { Link } from 'react-router-dom';
import WorkoutCard from './WorkoutCard';

function WorkoutList({ workouts, onDelete }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredWorkouts = workouts.filter((w) =>
    w.exerciseType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalSets = filteredWorkouts.reduce((sum, w) => sum + Number(w.sets), 0);

  return (
    <section>
      <div className="card">
        <h2>Історія фітнес-тренувань</h2>
        <div className="filter-bar">
          <input
            type="text"
            placeholder="Пошук за видом вправи..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Link to="/workouts/new" className="btn">
            + Додати тренування
          </Link>
        </div>
        <div className="stats-box">
          <span>Знайдено тренувань: {filteredWorkouts.length}</span>
          <span>Загалом підходів: {totalSets}</span>
        </div>
        {filteredWorkouts.length === 0 ? (
          <p>Записів тренувань не знайдено.</p>
        ) : (
          <div className="workout-grid">
            {filteredWorkouts.map((workout) => (
              <WorkoutCard
                key={workout.id}
                workout={workout}
                onDelete={onDelete}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default WorkoutList;