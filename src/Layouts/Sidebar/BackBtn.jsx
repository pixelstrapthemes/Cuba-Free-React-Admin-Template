import React from 'react';
import { LI } from '../../AbstractElements';
import { Back } from '../../Constant';

const BackBtn = () => {
   return (
       <LI className='back-btn'>
         <div className='mobile-back text-end'>
           <span>{Back}</span>
           <i className="fa fa-angle-right ps-2" aria-hidden="true"></i>
         </div>
       </LI>
   );
}
export default BackBtn;
