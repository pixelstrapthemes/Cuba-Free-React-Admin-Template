import React from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import { BasicCardParagraph, BasicCardTitle } from '../../../Constant';
import { P } from '../../../AbstractElements';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';

const BasicCard = () => {
   return (
     <Col sm={12} xl={6}>
       <Card>
         <CommonHeaderWithPara heading={BasicCardTitle} subTitle={BasicCardParagraph} />
         <CardBody>
           <P className='mb-0'>
             {'Tabs have long been used to show alternative views of the same group of information tabs in software. Known as'}
             <em className='txt-danger'> {'“module tabs”'}, </em> 
             {'these are still used today in web sites. For instance, airline companies such as Ryanair, easyJet and AirMalta use module tabs to enable the user to switch between bookings for flights, hotels and car hire.'}
           </P>
         </CardBody>
       </Card>
     </Col>
   );
}
export default BasicCard;
