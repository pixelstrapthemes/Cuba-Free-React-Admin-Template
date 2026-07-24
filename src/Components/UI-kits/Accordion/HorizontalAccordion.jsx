import React, { useState } from 'react';
import { Card, CardBody, Col, Collapse, Row } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { HorizontalAccordionBodyPara, HorizontalAccordionHeader, HorizontalAccordionTitle } from '../../../Constant';
import { Btn } from '../../../AbstractElements';

const HorizontalAccordion = () => {
   const [open, setOpen] = useState(false);
   const toggle = () => setOpen(!open);
   return (
     <Col md={6} sm={12}>
       <Card>
         <CommonHeaderWithPara heading={HorizontalAccordionTitle} subTitle={<>Add the <code>{".collapse-horizontal"}</code> modifier class to transition the width instead of height and set a width on the immediate child element.</>} />
         <CardBody>
           <div className='common-flex'>
             <Btn color='secondary' target='collapse' onClick={toggle}>
               {HorizontalAccordionHeader}
             </Btn>
           </div>
           <Row>
             <Col sm={5}>
               <Collapse className='collapse-horizontal mt-3' id='collapse' isOpen={open}>
                 <Card className='bg-secondary-light accordion-h-space mb-0'>
                   <CardBody>{HorizontalAccordionBodyPara}</CardBody>
                 </Card>
               </Collapse>
             </Col>
           </Row>
         </CardBody>
       </Card>
     </Col>
   );
}
export default HorizontalAccordion;
