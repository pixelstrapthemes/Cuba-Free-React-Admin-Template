import React, { useState } from 'react';
import { Alert, Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { LeftBorderAlertTitle, LeftBorderBodyPara } from '../../../Constant';
import { CircleIcon } from '../../../CommonComponent/SvgIcons';
import { Btn, P } from '../../../AbstractElements';

const LeftBorderAlert = () => {
   const [open, setOpen] = useState(true);
   const toggle = () => {
     setOpen(!open);
   };
   return (
     <Col xl={6}>
       <Card className='height-equal'>
         <CommonHeaderWithPara heading={LeftBorderAlertTitle} subTitle={<>Use the <code>{".border-left-wrapper"}</code> to change border-left radius.</>} />
         <CardBody className='live-dark'>
           <Alert color='light-dark' className='light alert-dismissible fade show text-dark border-left-wrapper' isOpen={open}>
             <CircleIcon />
             <P>{LeftBorderBodyPara}</P>
             <Btn color='default' className='btn-close' onClick={toggle}></Btn>
           </Alert>
         </CardBody>
       </Card>
     </Col>
   );
}
export default LeftBorderAlert;
