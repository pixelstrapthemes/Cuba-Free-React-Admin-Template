import React from 'react';
import { Earning, Expense } from '../../../Constant';
import { LI, UL } from '../../../AbstractElements';

const BalanceData = () => {
   return (
     <UL className='balance-data simple-list flex-row'>
       <LI>
         <span className='circle bg-warning'> </span>
         <span className='f-light ms-1'>{Earning}</span>
       </LI>
       <LI>
         <span className='circle bg-primary'> </span>
         <span className='f-light ms-1'>{Expense}</span>
       </LI>
     </UL>
   );
}

export default BalanceData;
