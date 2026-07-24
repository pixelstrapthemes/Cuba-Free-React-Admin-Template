import React, { useState } from 'react';
import { Accordion, AccordionBody, AccordionHeader, AccordionItem, Card, CardBody, Col } from 'reactstrap';
import { P } from '../../../AbstractElements';
import SimpleAccordionContents from './SimpleAccordionContents';
import SimpleAccordionContents2 from './SimpleAccordionContents2';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { SimpleAccordionBodyPara, SimpleAccordionBodyText1, SimpleAccordionEmText, SimpleAccordionHeader1, SimpleAccordionTitle, } from '../../../Constant';
import { ChevronDownIcon } from '../../../CommonComponent/SvgIcons';

const SimpleAccordion = () => {
   const [open, setOpen] = useState('1');
   const toggle = (id) => {
      if(open === id){
         setOpen();
      }else{
         setOpen(id);
      }
   }
   return (
     <Col sm={12} xl={6}>
       <Card className='height-equal'>
         <CommonHeaderWithPara heading={SimpleAccordionTitle} subTitle={<>Click the accordions below to expand/collapse the accordion content. Use the <code>{".accordion."}</code>.</>} />
         <CardBody>
           <div className='simple-Accordion'>
             <Accordion className='dark-accordion' open={open} toggle={toggle}>
               <AccordionItem>
                 <AccordionHeader targetId='1'>
                   {SimpleAccordionHeader1}
                   <i className='svg-color'>
                     <ChevronDownIcon />
                   </i>
                 </AccordionHeader>
                 <AccordionBody accordionId='1'>
                   <P>
                     {SimpleAccordionBodyText1}
                     <em className='txt-danger'>{SimpleAccordionEmText}</em>
                     {SimpleAccordionBodyPara}
                   </P>
                 </AccordionBody>
               </AccordionItem>
               <SimpleAccordionContents />
               <SimpleAccordionContents2 />
             </Accordion>
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default SimpleAccordion;
