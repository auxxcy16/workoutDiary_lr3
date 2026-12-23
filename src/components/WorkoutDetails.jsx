import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { deleteWorkout } from '../features/workoutsSlice';

function WorkoutDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const workouts = useSelector((state) => state.workouts.items);

  const workout = workouts.find((w) => w.id === id);

  if (!workout) {
    return (
      <section className="card">
        <h2>Тренування не знайдено</h2>
        <Link to="/" className="btn">Повернутися до списку</Link>
      </section>
    );
  }

  const handleDelete = async () => {
    await dispatch(deleteWorkout(workout.id));
    navigate('/');
  };

  return (
    <section className="card">
      <h2>Деталі тренування: {workout.exerciseType}</h2>
      <p><strong>Дата:</strong> {workout.date}</p>
      <p><strong>Кількість підходів:</strong> {workout.sets}</p>
      <p><strong>Кількість повторень:</strong> {workout.reps}</p>
      <p><strong>Робоча вага:</strong> {workout.weight} кг</p>
      <p><strong>Загальний тоннаж:</strong> {workout.sets * workout.reps * workout.weight} кг</p>
      <div className="actions" style={{ marginTop: '1.5rem' }}>
        <button type="button" className="btn btn-danger" onClick={handleDelete}>
          Видалити
        </button>
        <Link to="/" className="btn btn-secondary">
          Назад до списку
        </Link>
      </div>
    </section>
  );
}

export default WorkoutDetails;
