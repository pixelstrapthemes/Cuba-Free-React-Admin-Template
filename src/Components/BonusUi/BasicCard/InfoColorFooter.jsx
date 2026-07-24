import React from 'react';
import { Card, CardBody, CardFooter, Col } from 'reactstrap';
import { CubaTheme, InfoColorFooterTitle, WebDeveloper } from '../../../Constant';
import { H5, H6, P } from '../../../AbstractElements';
import CommonHeader from '../../../CommonComponent/CommonHeader';

const InfoColorFooter = () => {
   return (
     <Col xl={4} sm={12}>
       <Card className='height-equal'>
         <CommonHeader smallHeading={InfoColorFooterTitle} />
         <CardBody>
           <H5 className='pb-2'> {WebDeveloper} </H5>
           <P className='mb-0'>{'A programmer who uses the client-server architecture to create World Wide Web applications is known as a web developer. The apps generally employ any general-purpose programming language on the server and HTML, CSS, and JavaScript on the client.'}</P>
         </CardBody>
         <CardFooter className='bg-info'>
           <H6 className='mb-0 text-end'>{CubaTheme}</H6>
         </CardFooter>
       </Card>
     </Col>
   );
}
export default InfoColorFooter;
