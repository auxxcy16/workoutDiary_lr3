import { Link } from 'react-router-dom';

function WorkoutCard({ workout, onDelete }) {
  return (
    <article className="workout-card">
      <div className="workout-info">
        <h3>{workout.exerciseType}</h3>
        <p className="workout-meta">
          Дата: {workout.date} | Підходи: {workout.sets} × {workout.reps} повт. | Вага: {workout.weight} кг
        </p>
      </div>
      <div className="actions">
        <Link to={`/workouts/${workout.id}`} className="btn">
          Деталі
        </Link>
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => onDelete(workout.id)}
        >
          Видалити
        </button>
      </div>
    </article>
  );
}

export default WorkoutCard;
