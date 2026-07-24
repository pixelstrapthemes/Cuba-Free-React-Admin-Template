import React, { useState } from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { DismissingBodyPara, DismissingDarkAlertTitle } from '../../../Constant';
import { HeartIcon } from '../../../CommonComponent/SvgIcons';
import { Alerts, Btn, P } from '../../../AbstractElements';

const DismissingDarkAlert = () => {
   const [open, setOpen] = useState(true);
   const toggle = () => {
     setOpen(!open);
   };
   return (
     <Col sm={12} xl={6}>
       <Card className='height-equal'>
         <CommonHeaderWithPara heading={DismissingDarkAlertTitle} subTitle={<>Use the <code>{".alert-dismissibl"}e</code> utility class to quickly remove the alerts.</>} />
         <CardBody>
           <Alerts color='secondary' className='dark alert-dismissible fade show' isOpen={open}>
             <HeartIcon />
             <P>{DismissingBodyPara}</P>
             <Btn color='default' className='btn-close' onClick={toggle}></Btn>
           </Alerts>
         </CardBody>
       </Card>
     </Col>
   );
}
export default DismissingDarkAlert;
