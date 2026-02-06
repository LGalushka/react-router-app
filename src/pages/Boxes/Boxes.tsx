import Button from '../../components/UI/Button/Button';
import Card from '../../components/UI/Card/Card';
import styles from './Boxes.module.css';
import { useState } from 'react';
import { BOXES_DATA } from '../../data/boxesData';
import { Link, useNavigate } from 'react-router-dom';

interface Box {
  id: string;
  name: string;
  type: string;
  description: string
}


const Boxes = () => {

  const navigate = useNavigate();

  const [boxes, setBoxes] = useState<Box[]>(BOXES_DATA);

  const handleClickServer = (id: string) => {
    navigate(`/server/${id}`)
  }
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Сервера системы</h2>

      <div className={styles.list}>
        {boxes.map((item) => (
          <Card key={item.id}>
            <div className={styles.details}>
             <Link to={`/server/${item.id}`} className={styles.serverLink}>
              <span className={styles.idServer}>{item.id}</span>             
             </Link>
            </div>
            <div className={styles.blockBtn}>
              <Button onClick={() => handleClickServer(item.id)} variant='ghost'>
                Детали
              </Button>
            </div>
          </Card>
        ))}

      </div>
      
    </div>
  );
};

export default Boxes;