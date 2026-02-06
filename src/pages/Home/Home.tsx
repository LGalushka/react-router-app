import { useNavigate } from 'react-router-dom';
import Button from '../../components/UI/Button/Button';
import Card from '../../components/UI/Card/Card';
import styles from './Home.module.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Добро пожаловать на страницу LAB<span>BOX</span></h1>

      <Button 
      variant='ghost' 
      className={styles.homeActionButton}
      onClick={() => navigate('/labbox')}>
      Перейти на страницу LAB<span>BOX</span>
      </Button>

      <div className={styles.statsGrid}>
        <Card>
          <h3>Система готова</h3>
          <p>Все модули работают исправно.</p>
        </Card>

        <Card>
          <h3>Статистика</h3>
          <p>Сегодня зафиксировано 150 посещений.</p>
        </Card>
      </div>      
    </div>
  );
};

export default Home;