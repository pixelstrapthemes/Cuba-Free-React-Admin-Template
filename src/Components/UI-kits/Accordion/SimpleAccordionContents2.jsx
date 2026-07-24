import React from 'react';
import { AccordionBody, AccordionHeader, AccordionItem } from 'reactstrap';
import { SimpleAccordionBodyList, SimpleAccordionBodyPara2, SimpleAccordionHeader3 } from '../../../Constant';
import { LI, P, UL } from '../../../AbstractElements';
import { ChevronDownIcon } from '../../../CommonComponent/SvgIcons';

const SimpleAccordionContents2 = () => {
   return (
     <AccordionItem>
       <AccordionHeader targetId='3'>
         {SimpleAccordionHeader3}
         <i className='svg-color'>
           <ChevronDownIcon />
         </i>
       </AccordionHeader>
       <AccordionBody accordionId='3'>
         <P>{SimpleAccordionBodyPara2}</P>
         <UL className='simple-list d-flex flex-column gap-2 accordions-content'>
           {SimpleAccordionBodyList.map((list, i) => (
             <LI key={i}>{list}</LI>
           ))}
         </UL>
       </AccordionBody>
     </AccordionItem>
   );
}
export default SimpleAccordionContents2;
