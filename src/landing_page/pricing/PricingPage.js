import React from 'react';
import Hero from './Hero';
import Brokerage from './Brokerage'
import Table from './Table';


function PricingPage() {
    return ( 
        <>
        
        <Hero />
        <Table />
        {/* <h5>
<a href=''  className='text-center' style={{textDecoration: "none"}}>Calculate your costs upfront</a> using our brokerage calculator</h5> */}

        <Brokerage />
        </>
     );
}

export default PricingPage;