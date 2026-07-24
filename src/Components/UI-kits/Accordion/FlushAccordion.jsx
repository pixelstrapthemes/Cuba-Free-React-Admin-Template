import { useState } from 'react';
import { Accordion, AccordionBody, AccordionHeader, AccordionItem, Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { FlushAccordionHeader, FlushAccordionList, FlushAccordionTitle } from '../../../Constant';
import { LI, UL } from '../../../AbstractElements';
import FlushAccordionContents from './FlushAccordionContents';

const FlushAccordion = () => {
   const [open, setOpen] = useState('1');
   const toggle = (id) => {
     if (open === id) { setOpen();} 
     else { setOpen(id);}
   };
   return (
     <Col sm={12} xl={6}>
       <Card className='height-equal'>
         <CommonHeaderWithPara heading={FlushAccordionTitle} subTitle={<>Add <code>{".accordion-flush"}</code> to remove the default <code>{"background-color"}</code> some borders, and some rounded corners to render accordions edge-to-edge with their parent container.</>} />
         <CardBody>
           <div className='Flush-Accordion'>
             <Accordion flush className='dark-accordion' open={open} toggle={toggle}>
               <AccordionItem>
                 <AccordionHeader targetId='1'>{FlushAccordionHeader}</AccordionHeader>
                 <AccordionBody accordionId='1'>
                   <UL className='simple-list d-flex flex-column gap-1 accordions-content'>
                     {FlushAccordionList.map((list, i) => (
                       <LI key={i}>{list}</LI>
                     ))}
                   </UL>
                 </AccordionBody>
               </AccordionItem>
              <FlushAccordionContents />
             </Accordion>
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default FlushAccordion;
