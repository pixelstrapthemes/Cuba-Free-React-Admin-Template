import { Fragment } from "react";
import { withIconsAccordionData } from "../../../Data/UiKitsData/AccordionData";
import CommonAccordion from "./CommonAccordion";
import { LI, UL } from "../../../AbstractElements";

const WithIconsAccordionList = () => {
   return (
     <Fragment>
       {withIconsAccordionData.map((data) => (
         <CommonAccordion key={data.id} id={data.id} accordionIcon={true} isIcon={true} accordionIconName={data.icon} headerTitle={data.title}>
           <UL className='simple-list d-flex flex-column gap-2 accordions-content'>
             {data.body.map((item, i) => (
               <LI key={i}>
                 {item.strongText && <strong>{item.strongText}</strong>}
                 {item.list}
               </LI>
             ))}
           </UL>
         </CommonAccordion>
       ))}
     </Fragment>
   );
}
export default WithIconsAccordionList;
