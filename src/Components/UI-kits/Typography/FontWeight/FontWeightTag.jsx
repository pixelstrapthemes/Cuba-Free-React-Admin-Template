import React from 'react';
import { FontCode1, FontCode2, FontCode3, FontCode4, FontCode5, FontHeading1, FontHeading2, FontHeading3, FontHeading4, FontHeading5 } from '../../../../Constant';
import { H1, H2, H3, H4, H5 } from '../../../../AbstractElements';
import { CardBody } from 'reactstrap';

const FontWeightTag = () => {
   return (
     <CardBody className='d-flex flex-column gap-3'>
       <H1 className='f-w-700'>
         {FontHeading1}<code>{FontCode1}</code>
       </H1>
       <H2 className='f-w-600'>
         {FontHeading2}<code>{FontCode2}</code>
       </H2>
       <H3 className='f-w-500'>
         {FontHeading3}<code>{FontCode3}</code>
       </H3>
       <H4 className='f-w-400'>
         {FontHeading4}<code> {FontCode4}</code>
       </H4>
       <H5 className='f-w-300'>
         {FontHeading5}<code>{FontCode5}</code>
       </H5>
     </CardBody>
   );
}

export default FontWeightTag;
