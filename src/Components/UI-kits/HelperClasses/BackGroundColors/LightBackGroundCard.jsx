import { Col } from 'reactstrap';
import { H6 } from '../../../../AbstractElements';
import { LightBackgrounds, LightPrimary } from '../../../../Constant';
import { lightBackGroundData } from '../../../../Data/UiKitsData/HelperClassesData';

const LightBackGroundCard = () => {
   return (
     <Col xl={4} sm={6}>
       <div className='border-wrapper h-100 border'>
         <H6 className='mb-3'>{LightBackgrounds}</H6>
         <div className='helper-common-box'>
           <div className='helper-box alert-light-primary'> </div>
           <span>{LightPrimary} </span>
         </div>
         {lightBackGroundData.map((data) => (
           <div className='helper-common-box' key={data.id}>
             <div className={`helper-box alert-light-${data.lightColor}`}></div>
             <span>{data.text}</span>
           </div>
         ))}
       </div>
     </Col>
   );
}
export default LightBackGroundCard;
