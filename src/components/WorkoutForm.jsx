import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addWorkout } from '../features/workoutsSlice';

function WorkoutForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [exerciseType, setExerciseType] = useState('');
  const [sets, setSets] = useState('');
  const [reps, setReps] = useState('');
  const [weight, setWeight] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!exerciseType.trim() || sets <= 0 || reps <= 0 || weight < 0 || !date) {
      setError('Перевірте коректність введених даних (підходи та повторення > 0, вага >= 0).');
      return;
    }

    await dispatch(
      addWorkout({
        exerciseType: exerciseType.trim(),
        sets: Number(sets),
        reps: Number(reps),
        weight: Number(weight),
        date,
      })
    );

    navigate('/');
  };

  return (
    <section className="card">
      <h2>Нове тренування</h2>
      {error && <p className="error-text">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="exerciseType">Вид вправи:</label>
          <input
            id="exerciseType"
            type="text"
            value={exerciseType}
            onChange={(e) => setExerciseType(e.target.value)}
            placeholder="Наприклад: Жим лежачи"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="sets">Кількість підходів:</label>
          <input
            id="sets"
            type="number"
            min="1"
            value={sets}
            onChange={(e) => setSets(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="reps">Кількість повторень:</label>
          <input
            id="reps"
            type="number"
            min="1"
            value={reps}
            onChange={(e) => setReps(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="weight">Вага (кг):</label>
          <input
            id="weight"
            type="number"
            min="0"
            step="0.5"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="date">Дата тренування:</label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>
        <div className="actions">
          <button type="submit" className="btn">Зберегти</button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/')}
          >
            Скасувати
          </button>
        </div>
      </form>
    </section>
  );
}

export default WorkoutForm;
