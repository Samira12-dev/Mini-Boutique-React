import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './component/Navbar'
import CategoryFilter from './component/CategoryFilter'
import ProductList from './component/ProductList'
import Footer from './component/Footer'
import Cart from './pages/Cart'
import About from './pages/About'
import { Route, Routes } from 'react-router-dom'
import { products as initialProducts } from './assets/Data/ListProducts'
import Home from './pages/Home'
import AddProduct from './pages/AddProduct'
import PageNotFound from './pages/PageNotFound'
function App() {

  const [cart, setCart] = useState([]);
  const [productsList, setProductsList] = useState(initialProducts);


  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };
  const deleteCart = (id) => {
    setCart((prevCart) => prevCart.filter(item => item.id !== id));
  };

  const deleteProductFromList = (id) => {
    setProductsList((prevList) => prevList.filter(product => product.id !== id));

    deleteCart(id);
  };

  const addProduct = (newProduct) => {
    const productWithId = { ...newProduct, id: Date.now() }
    setProductsList((prevList) => [...prevList, productWithId])
  }



  return (
    <>
      <Navbar cartCount={cart.length} />
      <Routes>
        <Route
          path="/products"
          element={<ProductList products={productsList} addCart={addToCart} deleteCartItem={deleteProductFromList} />}
        />
        <Route path="/cart" element={<Cart cartItems={cart} deleteCart={deleteCart} />} />
        <Route path="/about" element={<About />} />
        <Route path="/" element={<Home />} />
        <Route path='/addproduct' element={<AddProduct addProduct={addProduct} />} />
        <Route path='*' element={<PageNotFound />} />

      </Routes>
      <Footer />



    </>
  )
}

export default App