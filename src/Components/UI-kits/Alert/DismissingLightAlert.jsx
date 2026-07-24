import React, { useState } from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { DismissingLightAlertTitle, DismissingLightBodyPara } from '../../../Constant';
import { Alerts, Btn, P } from '../../../AbstractElements';
import { BellIcon } from '../../../CommonComponent/SvgIcons';

const DismissingLightAlert = () => {
    const [open, setOpen] = useState(true);
    const toggle = () => {
      setOpen(!open);
    };
   return (
     <Col sm={12} xl={6}>
       <Card className='height-equal'>
         <CommonHeaderWithPara heading={DismissingLightAlertTitle} subTitle={<>Use the <code>{".alert-dismissibl"}e</code> utility class to quickly remove the alerts.</>} />
         <CardBody>
           <Alerts color='warning' className='alert-dismissible fade show' isOpen={open}>
             <BellIcon />
             <P>{DismissingLightBodyPara}</P>
             <Btn color='default' className='btn-close' onClick={toggle}></Btn>
           </Alerts>
         </CardBody>
       </Card>
     </Col>
   );
}
export default DismissingLightAlert;
