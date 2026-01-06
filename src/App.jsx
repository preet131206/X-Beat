import { useEffect, useState } from 'react'
import {Routes, Route, useLocation, } from "react-router-dom";
import Home from './components/Home'
import FeaturedProducts from './components/FeaturedProducts'
import TopProducts from './components/TopProducts'
import Footer from './components/Footer'
import './App.css'
import ProductDetails from "./components/ProductDetails";
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import Cart from './components/Cart';
import AllProducts from './components/AllProducts';

function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <Navbar/>
      
        {/* <BrowserRouter> */}
      <Routes>
        <Route path='/' element={<Home/>}/>
        
        <Route path="/product-details/:id" element={<ProductDetails />} />
        {/* <Route path="/Navbar/AiOutlineShoppingCart" element={<ProductDetails />} /> */}
        <Route path='/topproducts' element={<TopProducts/>}/>
                <Route path="/cart" element={<Cart />} />
                <Route path='/allproducts' element={<AllProducts/>} />


      </Routes>

      {/* </BrowserRouter> */}
        <Footer/>
          
        
    </>
  )
}

export default App
