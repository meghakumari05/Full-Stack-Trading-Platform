import React from 'react'
import "./Hero.css";
import { Link } from 'react-router-dom';

function Hero () {
    return ( 
        <div className='container mb-5'>
            <div className='row text-center'>
            <img src='media/images/homeHero.png' alt='Hero iamge' className=' mb-5 mt-5' style={{width:"60%" , display: "block" ,
             margin: "auto"}}></img>
            <h1 className='mt-5'>Invest in everything</h1>
            <p>Online platform to invest in stocks, derivatives, mutual funds, and more</p>
            <Link  style={{width:"16%" ,margin: "0 auto"}} to='/signup' type="button" className="p-2 btn btn-primary mb-5 button">Signup for Free</Link>
            </div>
        </div>
     );
}

export default Hero ;
