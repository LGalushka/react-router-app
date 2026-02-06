import { Outlet } from 'react-router-dom';
import styles from './MainLayout.module.css';
import Sidebar from '../Sidebar/Sidebar';


const MainLayout = () => {
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <h1>My App Practice</h1>
      </header>

      <div className={styles.body}>
        <aside className={styles.sidebar}>
          <Sidebar />
        </aside>
        
        <main className={styles.content}>
          {/** Здесь будет рендериться активная страница */}

          <Outlet />  {/* Твои страницы Home, Users, About будут тут */}

        </main>        
      </div>   
      <footer className={styles.footer}>
        <p>© 2026 My React Practice. Сделано с любовью к JS.</p>
      </footer>   
    </div>
  );
};

export default MainLayout;