import React, { Fragment } from 'react';
import { customContentListData } from '../../../Data/UiKitsData/ListsData';
import { H6, Image, LI, P } from '../../../AbstractElements';

const CustomContentListItems = () => {
   return (
     <Fragment>
       {customContentListData.map((data) => (
         <LI className='list-group-item-action list-hover-primary' key={data.id}>
           <div className='d-flex w-100 justify-content-between align-items-center'>
             <div className='list-wrapper'>
               <Image className='list-img' src={data.image} alt='profile' />
               <div className='list-content'>
                 <H6>{data.name}</H6>
                 <P>{data.email}</P>
               </div>
             </div>
             <small className='text-muted'>{data.time}</small>
           </div>
           <P className='mb-1'>{data.para}</P>
           <small className='text-muted'>{data.followers}</small>
         </LI>
       ))}
     </Fragment>
   );
}
export default CustomContentListItems;
