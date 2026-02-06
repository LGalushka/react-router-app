import { Link } from "react-router-dom";

const NotFound = () => (
  <div style={{ textAlign: 'center', padding: '50px' }}>
    <h1>404</h1>
    <p>Страница потерялась в LAB<span>BOX</span></p>
    <Link to='/'>Вернуться на главную</Link>
  </div>
)

export default NotFound;