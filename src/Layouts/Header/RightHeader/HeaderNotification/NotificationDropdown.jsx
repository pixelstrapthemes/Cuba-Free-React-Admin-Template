import React from 'react';
import { LI, P, UL } from '../../../../AbstractElements';
import { Href } from '../../../../Constant';
import { notifyData } from '../../../../Data/LayoutHeaderData/RightHeaderData/RightHeaderData';

const NotificationDropdown = () => {
   return (
     <UL className='simple-list'>
       {notifyData.map((data, i) => (
         <LI className={`${data.statusColor}`} key={i}>
           <P>
             {data.status}
             <span className={`${data.titleFont}`}>{data.time}</span>
           </P>
           <a className='f-w-700' href={Href}>
             {data.checkText}
           </a>
         </LI>
       ))}
     </UL>
   );
}
export default NotificationDropdown;
