import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ProductList from './components/ProductList';
import AddProduct from './components/AddProduct';

function App() {
  return (
    <Router>
      <nav style={{padding:10}}>
        <Link to="/">Products</Link> | <Link to="/add">Add</Link>
      </nav>
      <Routes>
        <Route path="/" element={<ProductList/>} />
        <Route path="/add" element={<AddProduct/>} />
      </Routes>
    </Router>
  );
}

export default App;
