import { Fragment } from 'react';
import { Image, LI, UL } from '../AbstractElements';
import {dynamicImage} from './CommonImage';

const CustomersList = () => {
  const value = [1, 6, 7, 3, 8, 5];
   return (
     <div className='customers'>
       <UL className='simple-list flex-row d-flex'>
         {value.map((item, i, arr) => (
           <Fragment key={i}>
               <LI className='d-inline-block'>
                 <Image className='m-0 img-40 rounded-circle' src={`${dynamicImage(`dashboard/user/${item}.jpg`)}`} alt='user' />
               </LI>
             {i === arr.length - 1 && (
               <LI className='d-inline-block'>
                 <div className='light-card'>
                   <span className='f-w-500'>+{item}</span>
                 </div>
               </LI>
             )}
           </Fragment>
         ))}
       </UL>
     </div>
   );
}
export default CustomersList;
