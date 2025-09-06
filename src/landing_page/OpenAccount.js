import React from 'react';
import { Link } from 'react-router-dom';

function OpenAccount () {
    return ( 
        <div className='container p-5 mb-5'>
            <div className='row text-center'>
           
            <h1 className='mt-5'>Open a zerodha account</h1>
            <p>Modern platform and apps, 0 investments, and flat  20 intraday and F&O traders.</p>
            <Link  style={{width:"16%" ,margin: "0 auto"}} to="/signup" type="button" className="p-2 btn btn-primary mb-5">Sign up Now</Link>
            </div>
        </div>
     );
}

export default OpenAccount ;