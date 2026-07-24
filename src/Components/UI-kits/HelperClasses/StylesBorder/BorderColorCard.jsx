import { Col } from 'reactstrap';
import { H6 } from '../../../../AbstractElements';
import { BorderColor, PrimaryBorder } from '../../../../Constant';
import { borderColorData } from '../../../../Data/UiKitsData/HelperClassesData';

const BorderColorCard = () => {
   return (
     <Col xxl={3} sm={6}>
       <div className='border-wrapper h-100 alert-light-light dark-helper'>
         <H6 className='mb-3'>{BorderColor}</H6>
         <div className='helper-common-box'>
           <div className='helper-box border-primary border'></div>
           <span>{PrimaryBorder}</span>
         </div>
         {borderColorData.map((data) => (
           <div className='helper-common-box' key={data.id}>
             <div className={`helper-box border-${data.borderColor} border`}></div>
             <span>{data.text}</span>
           </div>
         ))}
       </div>
     </Col>
   );
}
export default BorderColorCard;
