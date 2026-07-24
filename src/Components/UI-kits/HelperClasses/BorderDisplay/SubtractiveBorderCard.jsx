import { subtractiveBorderData } from '../../../../Data/UiKitsData/HelperClassesData';
import { Border, SubtractiveBorder } from '../../../../Constant';
import { Col } from 'reactstrap';
import { H6 } from '../../../../AbstractElements';

const SubtractiveBorderCard = () => {
   return (
     <Col xl={4} sm={6}>
       <div className='border-wrapper h-100 border'>
         <H6 className='mb-3'>{SubtractiveBorder}</H6>
         <div className='helper-common-box'>
           <div className='helper-box bg-light border border-0'></div>
           <span>{Border}{'-0'}</span>
         </div>
         {subtractiveBorderData.map((data) => (
           <div className='helper-common-box' key={data.id}>
             <div className={`helper-box bg-light border border-${data.borderClass}`}></div>
             <span>{data.text}</span>
           </div>
         ))}
       </div>
     </Col>
   );
}
export default SubtractiveBorderCard;
