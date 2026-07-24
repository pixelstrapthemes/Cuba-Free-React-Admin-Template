import React from 'react';
import { H4, LI, UL } from '../../../AbstractElements';
import { recentOrdersData } from '../../../Data/DashboardsData/DefaultData';

const OrderContent = () => {
   return (
     <UL className='order-content simple-list'>
       {recentOrdersData.map((data, i) => (
         <LI key={i}>
           <span className='recent-circle bg-primary'> </span>
           <div>
             <span className='f-light f-w-500'>{data.status}</span>
             <H4 className='mt-1 mb-0'>
               {data.orders}
               <span className='f-light f-14 f-w-400 ms-1'>{data.time} </span>
             </H4>
           </div>
         </LI>
       ))}
     </UL>
   );
}

export default OrderContent;
