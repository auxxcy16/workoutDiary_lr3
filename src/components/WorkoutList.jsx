import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchWorkouts, deleteWorkout } from '../features/workoutsSlice';
import WorkoutCard from './WorkoutCard';

function WorkoutList() {
  const dispatch = useDispatch();
  const { items: workouts, status, error } = useSelector((state) => state.workouts);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchWorkouts());
    }
  }, [status, dispatch]);

  const handleDelete = (id) => {
    dispatch(deleteWorkout(id));
  };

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

        {status === 'loading' && <p>Завантаження даних...</p>}
        {status === 'failed' && <p className="error-text">Помилка: {error}</p>}

        <div className="stats-box">
          <span>Знайдено тренувань: {filteredWorkouts.length}</span>
          <span>Загалом підходів: {totalSets}</span>
        </div>

        {status !== 'loading' && filteredWorkouts.length === 0 ? (
          <p>Записів тренувань не знайдено.</p>
        ) : (
          <div className="workout-grid">
            {filteredWorkouts.map((workout) => (
              <WorkoutCard
                key={workout.id}
                workout={workout}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default WorkoutList;
