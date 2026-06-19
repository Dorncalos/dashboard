import './App.scss'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap"
import {BrowserRouter as Router,Routes, Route, Outlet} from 'react-router-dom'
import Home from './pages/home/home.jsx'
import Products from './pages/products/products.jsx'
import Users from './pages/users/users.jsx'
import Navbar from './components/navbar/navbar.jsx'
import Footer from './components/footer/footer.jsx'
import Menu from './components/menu/menu.jsx'
import Product from './pages/product/product.jsx'
import User from './pages/user/user.jsx'

const Layout = () => {
  return (
    <div className="main-layout">
      <Navbar/>
      <div className="con">
        <div className="menuContainer">
          <Menu/>
        </div>
        <div className="contentContainer">
          <Outlet/>
        </div>
      </div>
      <Footer/>
    </div>
  )
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout/>}>
          <Route path="/" element = {<HomePage/>}/>
          <Route path="/products" element = {<Products/>}/>
          <Route path="/users" element = {<Users/>}/>
          <Route path="/products/:id" element = {<Product/>}/>
          <Route path="/users/:id" element = {<User/>}/>
        </Route> 
      </Routes>

    
    </Router>
  )
}

const HomePage = () => {

    return (
      <div className="App">
        
        <Home/>
      
      </div>
    );
  }

export default App



