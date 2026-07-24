import React from 'react';
import { Col } from 'reactstrap';
import { H6, LI, UL } from '../../../../AbstractElements';
import { UnOrderListItem1, UnOrderListTitle} from '../../../../Constant';
import { unOrderData } from '../../../../Data/UiKitsData/TypographyData';

const UnOrderList = () => {
   return (
     <Col md={6} xxl={4}>
       <div className='card-wrapper border rounded-3'>
         <H6 className='sub-title fw-bold'>{UnOrderListTitle}</H6>
         <UL className='simple-list'>
           <LI>{UnOrderListItem1}</LI>
           {unOrderData.map((item, i) => (
             <LI key={i}>{item}</LI>
           ))}
         </UL>
       </div>
     </Col>
   );
}
export default UnOrderList;
