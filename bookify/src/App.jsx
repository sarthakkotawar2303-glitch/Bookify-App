import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { Route, Routes } from 'react-router-dom'

// pages
import RegisterPage from './pages/Register'
import LoginPage from './pages/Login'
import NavPage from './components/navbar'
import ListPage from './pages/list'
import HomePage from './pages/home'
import ViewPage from './pages/view'
import OrderPage from './pages/order'

function App() {
   return (
    <div className="app-wrapper">
      <NavPage />

      <div className="container py-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/list" element={<ListPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/books/view/:bookId" element={<ViewPage />} />
          <Route path="/book/orders" element={<OrderPage />} />
        </Routes>
      </div>
    </div>
  );
}


export default App
