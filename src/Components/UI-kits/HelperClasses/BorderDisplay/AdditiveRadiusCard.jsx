import { Col } from 'reactstrap';
import { H6 } from '../../../../AbstractElements';
import { AdditiveRadius, Rounded } from '../../../../Constant';
import { additiveRadiusData } from '../../../../Data/UiKitsData/HelperClassesData';

const AdditiveRadiusCard = () => {
   return (
     <Col xl={4} sm={12}>
       <div className='border-wrapper h-100 border'>
         <H6 className='mb-3'>{AdditiveRadius}</H6>
         <div className='helper-common-box'>
           <div className='helper-radius radius-wrapper rounded'></div>
           <span>{Rounded}</span>
         </div>
         {additiveRadiusData.map((data) => (
           <div className='helper-common-box' key={data.id}>
             <div className={`helper-radius radius-wrapper rounded-${data.roundedClass}`}></div>
             <span>{data.text}</span>
           </div>
         ))}
       </div>
     </Col>
   );
}
export default AdditiveRadiusCard;
