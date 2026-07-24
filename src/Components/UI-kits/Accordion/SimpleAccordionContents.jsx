import { AccordionBody, AccordionHeader, AccordionItem } from "reactstrap";
import { SimpleAccordionHeader2, SimpleStrongNextText1, SimpleStrongNextText2, SimpleStrongNextText3, SimpleStrongText, SimpleStrongText2, SimpleStrongText3 } from "../../../Constant";
import { P } from "../../../AbstractElements";
import { ChevronDownIcon } from "../../../CommonComponent/SvgIcons";

const SimpleAccordionContents = () => {
   return (
       <AccordionItem>
         <AccordionHeader targetId='2'>
           {SimpleAccordionHeader2}
           <i className='svg-color'><ChevronDownIcon /></i>
         </AccordionHeader>
         <AccordionBody accordionId='2'>
           <P className='mb-3'>
             <strong> {SimpleStrongText}</strong> {SimpleStrongNextText1}
           </P>
           <P className='mb-3'>
             <strong> {SimpleStrongText2}</strong> {SimpleStrongNextText2}
           </P>
           <P>
             <strong> {SimpleStrongText3}</strong>
             {SimpleStrongNextText3}
           </P>
         </AccordionBody>
       </AccordionItem>
   );
}
export default SimpleAccordionContents;
