import React from 'react';
import { Col } from 'reactstrap';
import CommonCreativeCard from './CommonCreativeCard';
import { BorderBottomText1, BorderBottomTitle, UseTheClass } from '../../../Constant';
import { P } from '../../../AbstractElements';

const BorderBottom = () => {
   return (
     <Col sm={12} md={6}>
       <CommonCreativeCard headerClass='border-b-info' heading={BorderBottomTitle} paragraph={<>{UseTheClass} <code>{'.b-b-*'}</code> {BorderBottomText1}</>}>
         <P className='mb-0'>
           {'A navigation bar is a particularly important feature because it allows visitors to quickly and easily find'}
           <em className='txt-danger'> {'important pages on your website,'} </em> 
           {'like your blog, product pages, pricing, contact info, and documentation. This improves the chances of visitors browsing your site longer, which can boost your page views and reduce your bounce rate.'}
         </P>
       </CommonCreativeCard>
     </Col>
   );
}
export default BorderBottom;
