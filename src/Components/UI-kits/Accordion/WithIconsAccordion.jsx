import React, { useState } from 'react';
import { Accordion, AccordionBody, AccordionHeader, AccordionItem, Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { WithIconsAccordionBodyPara, WithIconsAccordionEmText, WithIconsAccordionHeader, WithIconsAccordionTitle } from '../../../Constant';
import { P } from '../../../AbstractElements';
import WithIconsAccordionList from './WithIconsAccordionList';
import { BellIcon, ChevronDownIcon } from '../../../CommonComponent/SvgIcons';

const WithIconsAccordion = () => {
   const [open, setOpen] = useState('');
   const toggle = (id) => {
     if (open === id) {
       setOpen();
     } else {
       setOpen(id);
     }
   };
   return (
     <Col xl={6} sm={12}>
       <Card>
         <CommonHeaderWithPara heading={WithIconsAccordionTitle} subTitle={<>Use the <code>{".accordion"}</code> & <code>{"feather icons"}</code> through change look icons accordion.</>} />
         <CardBody className='accordion-border icon-accordion'>
           <Accordion className='dark-accordion' open={open} toggle={toggle}>
             <AccordionItem>
               <AccordionHeader targetId='1'>
                 <i className='svg-wrapper'><BellIcon /></i>
                 {WithIconsAccordionHeader}
                 <i className='svg-color'><ChevronDownIcon /></i>
               </AccordionHeader>
               <AccordionBody accordionId='1'>
                 <P><em className='txt-danger'>"{WithIconsAccordionEmText}"</em>{WithIconsAccordionBodyPara}</P>
               </AccordionBody>
             </AccordionItem>
             <WithIconsAccordionList />
           </Accordion>
         </CardBody>
       </Card>
     </Col>
   );
}
export default WithIconsAccordion;
