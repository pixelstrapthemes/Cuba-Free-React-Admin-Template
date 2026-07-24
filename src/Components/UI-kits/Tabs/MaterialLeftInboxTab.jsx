import { CardBody } from "reactstrap";
import { H6, Image, P } from "../../../AbstractElements";
import { MaterialTabInboxEmText, MaterialTabInboxEmail, MaterialTabInboxName, MaterialTabInboxPara } from "../../../Constant";
import { dynamicImage } from "../../../CommonComponent/CommonImage";

const MaterialLeftInboxTab = () => {
   return (
     <CardBody className='p-0'>
       <div className='main-inbox'>
         <div className='header-inbox justify-content-start gap-2'>
           <div className='header-left-inbox'>
             <div className='inbox-img'>
               <Image src={`${dynamicImage(`ecommerce/07.jpg`)}`} alt='profile' />
             </div>
           </div>
           <div className='inbox-content'>
             <H6>{MaterialTabInboxName}</H6>
             <P className='text-muted'>{MaterialTabInboxEmail}</P>
           </div>
         </div>
         <div className='body-inbox mt-2'>
           <div className='body-h-wrapper'>
             <i className='me-2 tab-space icofont icofont-star'></i>
             <em>{MaterialTabInboxEmText}</em>
           </div>
           <P className='pt-2'>{MaterialTabInboxPara}</P>
         </div>
       </div>
     </CardBody>
   );
}
export default MaterialLeftInboxTab;
