import React from 'react';
import { Col } from 'reactstrap';
import CommonCreativeCard from './CommonCreativeCard';
import { P } from '../../../AbstractElements';
import { BorderTopText1, BorderTopTitle, UseTheClass } from '../../../Constant';

const BorderTop = () => {
   return (
     <Col sm={12} md={6}>
       <CommonCreativeCard headerClass='border-t-danger' heading={BorderTopTitle} paragraph={<>{UseTheClass} <code>{'.b-t-*'}</code> {BorderTopText1}</>}>
         <P className='mb-0'>
            {'Tabs have long been used to show alternative views of the same group of information tabs in software. Known as'}
             <em className='txt-danger'> {'“module tabs”'}, </em> 
             {'these are still used today in web sites. For instance, airline companies such as Ryanair, easyJet and AirMalta use module tabs to enable the user to switch between bookings for flights, hotels and car hire.'}
         </P>
       </CommonCreativeCard>
     </Col>
   );
}
export default BorderTop;
