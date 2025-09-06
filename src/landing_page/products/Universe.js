import React from 'react';

function Universe() {
    return (  
        <div className='container mt-5'>
            <div className='row text-center'>
                <h2>The Zerodha Universe</h2>
                <p>Extend your trading and investment experience even further with our partner platforms</p>
                
                <div className='col-4 p-3 mt-5'>
                    <img src='media/images/zerodhaFundhouse.png' style={{width: "12rem"}}/>
                    <p></p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src='media/images/sensibullLogo.svg' style={{width: "12rem"}}/>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src='media/images/goldenpiLogo.png' style={{width: "12rem"}}/>

                </div>
                <div className='col-4 p-3'>
                    <img src='media/images/streakLogo.png' style={{width: "12rem"}} />
                    <p></p>
                </div>
                <div className='col-4 p-3'>
                    <img src='media/images/smallcaseLogo.png' style={{width: "12rem"}}/>
                </div>
                <div className='col-4 p-3'>
                    <img src='media/images/dittoLogo.png' style={{width: "8rem"}}/>

                </div>
                 {/* <button  style={{width:"16%" ,margin: "0 auto"}} type="button" className="p-2 btn btn-primary mt-5">Sign up for free</button> */}
           
            </div>
        </div>
    );
}

export default Universe;