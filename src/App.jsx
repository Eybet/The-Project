import './App.css'
import Home from './assets/Home';
import Nav from './assets/Nav';
import Signup from './assets/sign';
import Login from './assets/login';
import { BrowserRouter , Routes , Route} from 'react-router-dom'
import Products from './assets/Products';
import Cart from './assets/Cart';
import Contact from './assets/Contact';

function App() {
  

  return (
    <BrowserRouter>
     {/* <Nav/>  */}
     <Routes>
      <Route path="/Product/:id" element={<Products/>}></Route>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/Signup" element={<Signup/>}></Route>
      <Route path="/Login" element={<Login/>}></Route>
      <Route path="/Cart" element={<Cart/>}></Route>
      <Route path="/Contact" element={<Contact/>}></Route>
      
     </Routes>
    </BrowserRouter>
  );
}

export default App
