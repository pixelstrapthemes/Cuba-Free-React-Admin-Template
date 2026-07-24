import { Col } from 'reactstrap';
import { H6 } from '../../../../AbstractElements';
import { Border1, BorderWidth } from '../../../../Constant';
import { borderWidthCard } from '../../../../Data/UiKitsData/HelperClassesData';

const BorderWidthCard = () => {
   return (
     <Col xxl={3} sm={6}>
       <div className='border-wrapper h-100 alert-light-light dark-helper'>
         <H6 className='mb-3'>{BorderWidth}</H6>
         <div className='helper-common-box'>
           <div className='helper-box border-1 border'> </div>
           <span>{Border1}</span>
         </div>
         {borderWidthCard.map((data) => (
           <div className='helper-common-box' key={data.id}>
             <div className={`helper-box border-${data.borderClass} border`}> </div>
             <span>{data.border}</span>
           </div>
         ))}
       </div>
     </Col>
   );
}
export default BorderWidthCard;
