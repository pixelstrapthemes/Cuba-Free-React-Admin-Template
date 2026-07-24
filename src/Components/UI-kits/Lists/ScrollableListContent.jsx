import React, { Fragment } from 'react';
import { scrollableListData } from '../../../Data/UiKitsData/ListsData';
import { H6, Image, LI, P } from '../../../AbstractElements';

const ScrollableListContent = () => {
   return (
     <Fragment>
       {scrollableListData.map((list) => (
         <LI className='list-group-item-action list-hover-primary' key={list.id}>
           <div className='list-wrapper gap-0'>
             <Image className='list-img' src={list.image} alt='profile' />
             <div className='list-content'>
               <H6>{list.name}</H6>
               <P>{list.email}</P>
               <small className='text-muted'>{list.time}</small>
             </div>
           </div>
         </LI>
       ))}
     </Fragment>
   );
}
export default ScrollableListContent;
