import { Fragment } from "react";
import CommonAccordion from "./CommonAccordion";
import { LI, P, UL } from "../../../AbstractElements";
import { SimpleAccordionBodyList, SimpleAccordionBodyPara2, SimpleAccordionHeader2, SimpleAccordionHeader3, SimpleStrongNextText1, SimpleStrongNextText2, SimpleStrongNextText3, SimpleStrongText, SimpleStrongText2, SimpleStrongText3 } from "../../../Constant";

const OutlineAccordionList = () => {
   return (
     <Fragment>
       <CommonAccordion headerTitle={SimpleAccordionHeader2} id='2' isIcon={true} itemClass='accordion-wrapper'>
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
       </CommonAccordion>
       <CommonAccordion headerTitle={SimpleAccordionHeader3} id='3' isIcon={true} itemClass='accordion-wrapper'>
         <P>{SimpleAccordionBodyPara2}</P>
         <UL className='simple-list d-flex flex-column gap-2 accordions-content'>
           {SimpleAccordionBodyList.map((list, i) => (
             <LI key={i}>{list}</LI>
           ))}
         </UL>
       </CommonAccordion>
     </Fragment>
   );
}
export default OutlineAccordionList;
