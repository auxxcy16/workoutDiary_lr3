import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import WorkoutForm from './WorkoutForm';

function WorkoutDetails({ workouts, onUpdate, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  const workout = workouts.find((w) => w.id === id);

  if (!workout) {
    return (
      <section className="card">
        <h2>Тренування не знайдено</h2>
        <Link to="/" className="btn">Повернутися до списку</Link>
      </section>
    );
  }

  const handleDelete = () => {
    onDelete(workout.id);
    navigate('/');
  };

  if (isEditing) {
    return (
      <WorkoutForm
        initialData={workout}
        onSave={(updated) => {
          onUpdate(updated);
          setIsEditing(false);
        }}
      />
    );
  }

  return (
    <section className="card">
      <h2>Деталі тренування: {workout.exerciseType}</h2>
      <p><strong>Дата:</strong> {workout.date}</p>
      <p><strong>Кількість підходів:</strong> {workout.sets}</p>
      <p><strong>Кількість повторень:</strong> {workout.reps}</p>
      <p><strong>Робоча вага:</strong> {workout.weight} кг</p>
      <p><strong>Загальний тоннаж:</strong> {workout.sets * workout.reps * workout.weight} кг</p>
      <div className="actions" style={{ marginTop: '1.5rem' }}>
        <button type="button" className="btn" onClick={() => setIsEditing(true)}>
          Редагувати
        </button>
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