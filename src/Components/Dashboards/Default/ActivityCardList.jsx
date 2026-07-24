import React from 'react';
import { activityData } from '../../../Data/DashboardsData/DefaultData';
import { H6, LI, P, UL } from '../../../AbstractElements';

const ActivityCardList = () => {
   return (
     <UL className='simple-list'>
       {activityData.map((data, i) => (
         <LI className='d-flex' key={i}>
           <div className={`activity-dot-${data.color}`}></div>
           <div className='w-100 ms-3'>
             <P className='d-flex justify-content-between mb-2'>
               <span className='date-content light-background'>{data.date}</span>
               <span>{data.time}</span>
             </P>
             <H6>
               {data.title}
               <span className='dot-notification'></span>
             </H6>
             <P className='f-light'>{data.description}</P>
           </div>
         </LI>
       ))}
     </UL>
   );
}
export default ActivityCardList;
