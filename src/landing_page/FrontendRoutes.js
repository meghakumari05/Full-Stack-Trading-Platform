
import React from 'react'
import { Routes, Route } from 'react-router-dom' 
import Navbar from './Navbar'
import HomePage from './home/HomePage';
import Signup from './signup/Signup';
import Login from './signup/login';
import AboutPage from './about/AboutPage';
import ProductPage from './products/ProductsPage'
import PricingPage from './pricing/PricingPage'
import SupportPage from './support/SupportPage'
import Footer from './Footer';
import '../index.css';
import NotFound from './NotFound';

const FrontendRoutes = () => {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path='/' element={<HomePage />} />
                <Route path='/signup' element={<Signup />} />
                <Route path='/login' element={<Login />} />
                <Route path='/about' element={<AboutPage />} />
                <Route path='/products' element={<ProductPage />} />
                <Route path='/pricing' element={<PricingPage />} >
                </Route>
                <Route path='/support' element={<SupportPage />} />
                <Route path='*' element={<NotFound />} />
            </Routes>
            <Footer />
        </>
    )
}

export default FrontendRoutes;
