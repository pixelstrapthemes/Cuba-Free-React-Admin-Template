import { Col } from 'reactstrap';
import { H6 } from '../../../../AbstractElements';
import { ExtendedBackground, LightBackground, LightCard } from '../../../../Constant';

const ExtendedBackGroundCard = () => {
   return (
     <Col xl={4} sm={12}>
       <div className='border-wrapper h-100 border'>
         <H6 className='mb-3'>{ExtendedBackground}</H6>
         <div className='helper-common-box'>
           <div className='helper-box light-card'> </div>
           <span>{LightCard}</span>
         </div>
         <div className='helper-common-box'>
           <div className='helper-box light-background border'></div>
           <span>{LightBackground} </span>
         </div>
       </div>
     </Col>
   );
}
export default ExtendedBackGroundCard;
