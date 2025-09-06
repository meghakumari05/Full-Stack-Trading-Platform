import React from 'react';

function Table() {
    return ( 
        <div className='container' >
            <div class="table-responsive">
  <table class="table align-middle mt-3">
    <thead>
      <tr>
       <th>&nbsp;</th>
       <th>Equity delivery			</th>
       <th>Equity intraday</th>
       <th>F&O - Futures</th>
       <th>F&O - Options</th>
      </tr>
    </thead>
    <tbody className='mt-5'>
      <tr>
        <td>Brokerage			</td>
        <td>Zero Brokerage</td>
        <td>0.03% or Rs. 20/executed order whichever is lower</td>
        <td>0.03% or Rs. 20/executed order whichever is lower	</td>
        <td>Flat Rs. 20 per executed order</td>
      </tr>
      <tr class="align-bottom">
      
      </tr>
      <tr>
        <td>STT/CTT		</td>
        <td>0.1% on buy & sell	</td>
        <td class="align-top">0.025% on the sell side	0.02% on the sell side</td>
        <td>0.125% of the intrinsic value on options that are bought and exercised</td>
        <td>0.1% on sell side (on premium)</td>
      </tr>
      <tr>
        <td>Transaction charges	</td>
<td>NSE: 0.00297%</td>
<td>BSE: 0.00375%	NSE: 0.00297%</td>
<td>BSE: 0.00375%	NSE: 0.00173%</td>
<td>BSE: 0	NSE: 0.03503% (on premium)BSE: 0.0325% (on premium)</td>
      </tr>
      <tr>
        <td>GST			</td>
        <td>18% on (brokerage + SEBI charges + transaction charges)</td>
        <td>18% on (brokerage + SEBI charges + transaction charges)</td>
        <td>18% on (brokerage + SEBI charges + transaction charges)	</td>
        <td>18% on (brokerage + SEBI charges + transaction charges)</td>
      </tr>
      <tr>
        <td>SEBI charges				</td>
        <td>₹10 / crore</td>
        <td>₹10 / crore</td>
        <td>₹10 / crore</td>
        <td>₹10 / crore</td>
      </tr>
      <tr>
        <td>Stamp charges				</td>
        <td>0.015% or ₹1500 / crore on buy side</td>
        <td>0.003% or ₹300 / crore on buy side</td>
        <td>0.002% or ₹200 / crore on buy side</td>
        <td>0.003% or ₹300 / crore on buy side</td>
      </tr>
    </tbody>
  </table>
</div>

        </div>
        
     );
}


export default Table;