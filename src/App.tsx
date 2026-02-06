import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout/MainLayout";
import Home from './pages/Home/Home';
import Users from "./pages/Users/Users";
import About from "./pages/About/About";
import UserDetail from "./pages/UserDetail/UserDetail";
import NotFound from "./components/UI/NotFound";
import BoxDetail from "./pages/BoxDetail/BoxDetail";
import Boxes from "./pages/Boxes/Boxes";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* MainLayout — родитель для всех. У него нет своего пути, он обертка */}
        <Route path="/" element={<MainLayout />}>
          {/* Эти страницы вставятся ВНУТРЬ MainLayout на место <Outlet /> */}
          <Route index element={<Home />} />  {/* index значит путь по умолчанию "/" */}
          <Route path="server" element={<Boxes />} />
          <Route path="users" element={<Users />} />
          <Route path="about" element={<About />} />

          {/**Динамический путь: :id — это "кармашек" для любого ID сервера */}
          <Route path="/users/:id" element={<UserDetail />} />
          <Route path="/server/:id" element={<BoxDetail />} />

          {/** 404 страница - должна быть в самом конце */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      
    </BrowserRouter>
  )
}

export default App;