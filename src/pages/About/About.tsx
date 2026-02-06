import { useState } from 'react';
import Card from '../../components/UI/Card/Card';
import styles from './About.module.css';
import Button from '../../components/UI/Button/Button';


const About = () => {
  const [isExpanded, setIsExpanded] = useState(false);


  return (
    <div className={styles.container}>        
      <section className={styles.intro}> 
        <h1>О проекте LAB<span>BOX</span></h1>
        <p className={styles.subtitle}>LAB<span>BOX</span> — это инновационная платформа для управления пользователями и мониторинга системных процессов. Мы верим, что сложные инструменты должны быть простыми в использовании, красивыми и быстрыми.</p>
      </section>

      <div className={styles.statsGrid}>
        <Card>
          <h3>Наша философия</h3>
          <p>Минимум лишнего - максимум функционала. Мы убираем барьеры между администратором и данными.</p>
        </Card>
        <Card>
          <h3>Технологии</h3>
          <p>React, TypeScript, CSS Modules и безупречная архитектура компонентов.</p>
        </Card>
        <Card>
          <h3>Управление данными</h3>
          <p>Мы предоставляем удобный интерфейс для контроля за правами доступа и статусами пользователей в реальном времени.</p>
        </Card>
        <Card>
          <h3>Безопасность и Типизация</h3>
          <p>Весь наш код написан на TypeScript, что гарантирует стабильность работы и отсутствие досадных ошибок в данных.</p>
        </Card>
        
      </div>

      <div className={styles.history}>
        <h2>Наша история</h2>
        <p>          
          Проект LAB<span>BOX</span> начался как небольшая идея по созданию 
          удобной панели управления...
        </p>
      {isExpanded && (
        <p className={styles.extraText}>
          Сегодня это полноценный инструмент, написанный на React и TypeScript. 
            Мы прошли путь от первой типизации `useState` до сложных систем навигации!
        </p>
      )}
      <Button
      variant='ghost'
      onClick={() => setIsExpanded(!isExpanded)}
      className={styles.historyBtn}
      >
        {isExpanded ? 'Свернуть' : 'Узнать больше'}
      </Button>

      </div>

      <div className={styles.footerInfo}>
        <p>Версия системы: 2.0.26</p>
        <p>Последний вход в систему: {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
</div>
    </div>
  );
};

export default About;