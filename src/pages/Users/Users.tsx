import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/UI/Button/Button';
import Card from '../../components/UI/Card/Card';
import styles from './Users.module.css';
import { useState } from 'react';


interface User {
  id: number;
  name: string;
  role: string;
  status: 'online' | 'offline';
}

const USERS_DATA: User[] = [
  { id: 1, name: 'Иван Иванов', role: 'Админ', status: 'online' },
  { id: 2, name: 'Мария Сидорова', role: 'Дизайнер', status: 'offline' },
  { id: 3, name: 'Алексей Петров', role: 'Разработчик', status: 'online' },
  { id: 4, name: 'Анна Смит', role: 'Маркетолог', status: 'online' },
];  


const Users = () => {
  
  const navigate = useNavigate();

  const [users, setUsers] = useState<User[]>(USERS_DATA);

  const handelProfileClick = (id: number) => {
  navigate(`/users/${id}`)
}

  const deleteUser = (id: number) => {
    const filteredUsers = users.filter(user => user.id !== id);
    setUsers(filteredUsers)
  }
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Пользователи системы</h2>

      <div className={styles.list}>
        {users.map((user) => (
          <Card key={user.id}>
            <div className={styles.userRow}>
              <div className={styles.avatar}>
                {user.name.charAt(0)}
              </div>
              <div className={styles.details}>

                <Link to={`/users/${user.id}`} className={styles.userLink}>
                <span className={styles.name}>{user.name}</span>
                </Link>

                <span className={styles.role}>{user.role}</span>
                
              </div>

              <div className={styles.statusBlock}>
                <span className={user.status === 'online' ? styles.dotOnline : styles.dotOffline }></span>
                {user.status}
                <Button onClick={() => handelProfileClick(user.id)} variant='primary'>
                  Профиль
                  </Button>
                  <Button 
                  variant='danger'
                  onClick={() => deleteUser(user.id)}>
                    Удалить
                  </Button>
              </div>              
            </div>
          </Card>
        ))}
      </div>      
    </div>
  );
};

export default Users;