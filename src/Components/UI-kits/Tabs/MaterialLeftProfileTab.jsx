import { Fragment } from "react";
import { Image, LI, P, UL } from "../../../AbstractElements";
import { materialTabProfileData } from "../../../Data/UiKitsData/TabsData";
import { dynamicImage } from "../../../CommonComponent/CommonImage";

const MaterialLeftProfileTab = () => {
   return (
     <Fragment>
       <P className='mb-0'></P>
       <div className='flex-space flex-wrap align-items-center'>
         <Image className='tab-img' src={`${dynamicImage(`ecommerce/08.jpg`)}`} alt='profile' />
         <UL className='simple-list d-flex flex-column gap-1'>
           {materialTabProfileData.map((list) => (
             <LI key={list.id}>
               <strong>{list.strongText}</strong>
               {list.text}
             </LI>
           ))}
         </UL>
       </div>
     </Fragment>
   );
}
export default MaterialLeftProfileTab;
