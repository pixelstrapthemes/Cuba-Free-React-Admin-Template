import React from 'react';
import { Card, CardBody, CardFooter, Col } from 'reactstrap';
import { H5, H6, P } from '../../../AbstractElements';
import { CubaTheme, InfoColorBodyTitle, UXDesigner } from '../../../Constant';
import CommonHeader from '../../../CommonComponent/CommonHeader';

const InfoColorBody = () => {
   return (
     <Col xl={4} sm={6}>
       <Card className='height-equal'>
         <CommonHeader smallHeading={InfoColorBodyTitle} />
         <CardBody className='bg-info'>
           <H5 className='pb-2'> {UXDesigner} </H5>
           <P className='mb-0'>{'It is the responsibility of the UX designer to make a product or service useful, pleasurable, and accessible. The word "user experience" is used by various industries, although it is most frequently related to digital design for websites and mobile applications.There is no need for coding in user experience design.'}</P>
         </CardBody>
         <CardFooter>
           <H6 className='mb-0 text-end'>{CubaTheme}</H6>
         </CardFooter>
       </Card>
     </Col>
   );
}
export default InfoColorBody;
