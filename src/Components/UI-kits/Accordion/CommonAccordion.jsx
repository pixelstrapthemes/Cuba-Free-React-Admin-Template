import React  from 'react';
import { AccordionBody, AccordionHeader, AccordionItem } from 'reactstrap';
import { ChevronDownIcon } from '../../../CommonComponent/SvgIcons';

const CommonAccordion = ({id, headerColor,itemClass,accordionIcon,accordionIconName ,headerTitle, isIcon, headerClass, children}) => {
   
   return (
     <AccordionItem className={itemClass}>
       <AccordionHeader targetId={`${id}`} color={headerColor} className={headerClass}>
           {accordionIcon ? <i className='svg-wrapper'>{accordionIconName}</i>: '' }
           {headerTitle}
           {isIcon ? <i className='svg-color'><ChevronDownIcon /></i> : ''}
       </AccordionHeader>
       <AccordionBody accordionId={`${id}`}>{children}</AccordionBody>
     </AccordionItem>
   );
}
export default CommonAccordion;
