import React from 'react';

function RightSection({imageURL, productName, description,learnMore}) {
    return (  
        <div className='container mt-5 '>
            <div className='row '>
            
                 <div className='col-4 mt-5 ' style={{marginLeft: "50px"}}>
                    <h3>{productName}</h3>
                    <p className='mt-4'>{description}</p>

                    <div className="mt-2" >
                    <a href={learnMore} style={{textDecoration: "none" }}>Learn More &nbsp;<i class="fa-solid fa-arrow-right"></i></a>
                    </div>

                </div>
                <div className='col-7 text-center'>
                    <img src={imageURL}/>
                </div>
            </div>
        </div>
    );
}

export default RightSection;