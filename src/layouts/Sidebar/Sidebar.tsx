import { NavLink } from 'react-router-dom';
import styles from './Sidebar.module.css';

const Sidebar = () => {
  return (
    <div className={styles.wrapper}>
      <nav className={styles.nav}>
        <div className={styles.logo}>LAB<span>BOX</span></div>

        {/** Ссылка на главную */}
        <NavLink
        to="/"
        className={({isActive})=> isActive ? styles.active : styles.link}
        >
          Главная
        </NavLink>

        {/**Ссылка по пользователей */}
        <NavLink 
        to='/users'
        className={({isActive}) => isActive ? styles.active : styles.link}
        >
          Пользователи
        </NavLink>

        {/**Ссылка на сервера */}
        <NavLink
        to='/server'
        className={({ isActive}) => isActive ? styles.active : styles.link}>
          Сервера
        </NavLink>

        {/**Ссылка о нас */}
        <NavLink
        to="/about"
        className={({isActive}) => isActive ? styles.active : styles.link}
        >
          О нас
        </NavLink>

      </nav>
    </div>
  );
};

export default Sidebar;