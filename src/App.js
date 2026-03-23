import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproduct from './components/Addproduct';
import Getproduct from './components/Getproduct';
import Makepayment from './components/Makepayment';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <header className="App-header">
          <h1>Classic Accessories</h1>
        </header>

        <Link to='/signup' className='navlinks'>Signup</Link>
        <Link to='/signin' className='navlinks'>Signin</Link>
        <Link to='/addproduct' className='navlinks'>Addproduct</Link>
        <Link to='/' className='navlinks'>Getproduct</Link>


        <Routes>
          <Route path='/signup' element={<Signup />} />
          <Route path='/signin' element={<Signin />} />
          <Route path='/addproduct' element={<Addproduct />} />
          <Route path='/' element={<Getproduct />} />
          <Route path='/makepayment' element={< Makepayment />} />

        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
