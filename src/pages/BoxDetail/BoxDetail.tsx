import { useNavigate, useParams } from 'react-router-dom';
import styles from './BoxDetail.module.css';
import { BOXES_DATA } from '../../data/boxesData';
import Button from '../../components/UI/Button/Button';

const BoxDetail = () => {

  const { id } = useParams<{id: string}>();

  const navigate = useNavigate();


  const findServer = BOXES_DATA.find(s => String(s.id) === id);


  

  if(!findServer) {
    return (
      <div className={styles.error}>
        <h2>Сервер с ID {id} не найден!</h2>
        <Button onClick={() => navigate('/server')}>
          Вернуться к списку серверов          
        </Button>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      {/*Кнопка назад*/}
      <Button variant='ghost' onClick={() => navigate(-1)}>
        &larr; Назад
      </Button>

      <div className={styles.card}>
        <h1>Сервер: {findServer.name}</h1>
        <p>ID сервера: {id}</p>
        <p>Тип сервера: {findServer.type}</p>
        <p>Описание: {findServer.description}</p>
      </div>
      
    </div>
  );
};

export default BoxDetail;