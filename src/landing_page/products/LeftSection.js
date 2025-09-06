import React from 'react';

function LeftSection({ imageURL, productName, description, tryDemo, learnMore, googlePlay, appStore }) {
    return (
        <div className='container mt-5 mb-5'>
            <div className='row '>
                <div className='col-7 text-center mb-5'>
                    <img src={imageURL}/>
                </div>
                <div className='col-4 mt-5'>
                    <h3>{productName}</h3>
                    <p className='mt-4'>{description}</p>

                    <div className="mt-2" style={{textDecoration: "none" }}>
                    <a href={tryDemo} >Try Demo &nbsp;<i class="fa-solid fa-arrow-right"></i></a>
                    <a href={learnMore} style={{marginLeft: "50px"}}>Learn More &nbsp;<i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                    
                    <div className="mt-4" style={{textDecoration: "none"}}>
                    <a href={googlePlay}>
                        <img src='media/images/googlePlayBadge.svg'/>
                    </a>
                    <a href={appStore}>
                        <img src='media/images/appstoreBadge.svg'
                        style={{marginLeft: "50px"}}/>
                    </a></div>

                </div>
            </div>
        </div>
    );
}

export default LeftSection;