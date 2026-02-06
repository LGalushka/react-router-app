import { useNavigate, useParams } from 'react-router-dom';
import styles from './UserDetail.module.css';
import Button from '../../components/UI/Button/Button';

const UserDetail = () => {
  const { id } = useParams<{id: string}>();
  const navigate = useNavigate();

  const users = [
    { id: '1', name: 'Иван', role: 'Admin'},
    { id: '2', name: 'Мария', role: 'User'}
  ];

  const user = users.find(u => u.id === id);

  // Редрект, если пользователь не найден
  if(!user) {
    return (
      <div className={styles.error}>
        <h2>Пользователь не найден!</h2>
        <Button onClick={() => navigate('/users')}>Вернуться к списку</Button>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {/*Кнопка назад*/}
      <Button variant='ghost' onClick={() => navigate(-1)}>
        &larr; Назад
      </Button>

      <div className={styles.card}>
        <h1>Профиль: {user.name}</h1>
        <p>ID пользователя: {id}</p>
        <p>Роль: {user.role}</p>
      </div>      
    </div>
  );
};

export default UserDetail;