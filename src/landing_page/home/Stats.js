import React from 'react';

function Stats() {
    return ( 
        <div className='container p-3'>
            <div className='row p-5'>
                <div className='col-6 p-5'>
                <h3 className='mb-5'>Trust with confidence</h3>

                <h4 >Customer-first always</h4>
                <p className='text-muted'>That's why 1.3+ customers trust zerodha with 3.5+ lakh crores worth of equity investments.</p>
                <h4>No spam or gimmicks</h4>
                <p className='text-muted'>No gimmicks, spam, "gamification" or annoying push notifications. High quality
                    apps that you use at your pace, the way you like.
                </p>
                <h4>The zerodha universe</h4>
                <p className='text-muted'>Not just a app but a whole ecosystem. Our investments in 300+ fintech startups
                    offer you tailored services specific to your needs.
              </p>
                <h4>Do better with money</h4>
                <p className='text-muted'>with initatives like Nudge and kill switch, we don't just facilite transactions,
                    but actively help you to do better with your money.
                </p>




                </div>
                <div className='col-6 p-5 '>
                    <img src='media/images/ecosystem.png' style={{width: "85%"}}/>
                
                <div className='text-center mt-4'>
                    <a href='' className='mx-4' style={{textDecoration: "none"}}>Explore our products    &nbsp;<i className="fa-solid fa-arrow-right"></i></a>
                    <a href='' style={{textDecoration: "none"}}>Try kite demo</a>
                </div>
            </div>
</div>

        </div>
     );
}

export default Stats;