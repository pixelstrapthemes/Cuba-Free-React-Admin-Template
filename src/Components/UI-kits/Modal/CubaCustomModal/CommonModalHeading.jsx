import React from 'react';
import { H5 } from '../../../../AbstractElements';

const CommonModalHeading = ({title1, title2, para}) => {
   return (
     <div className='title-wrapper pb-3 modal-heading'>
       <H5 className='theme-name mb-0'>
         <span>{title1}</span>{title2}
       </H5>
       <p>{para}</p>
     </div>
   );
}
export default CommonModalHeading;
