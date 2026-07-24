import { Fragment } from "react";
import { flushAccordionData } from "../../../Data/UiKitsData/AccordionData";
import CommonAccordion from "./CommonAccordion";
import { LI, UL } from "../../../AbstractElements";

const FlushAccordionContents = () => {
   return (
     <Fragment>
       {flushAccordionData.map((data) => (
         <CommonAccordion key={data.id} id={data.id} headerTitle={data.header}>
           <UL className='simple-list d-flex gap-2 flex-column accordions-content'>
             {data.list.map((item, i) => (
               <LI key={i}>{item.content}</LI>
             ))}
           </UL>
         </CommonAccordion>
       ))}
     </Fragment>
   );
}
export default FlushAccordionContents;
