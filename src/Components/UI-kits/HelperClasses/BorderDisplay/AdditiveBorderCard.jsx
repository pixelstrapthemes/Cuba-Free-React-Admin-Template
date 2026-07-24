import { Col } from 'reactstrap';
import { H6 } from '../../../../AbstractElements';
import { AdditiveBorder, Border } from '../../../../Constant';
import { additiveBorderData } from '../../../../Data/UiKitsData/HelperClassesData';

const AdditiveBorderCard = () => {
   return (
     <Col xl={4} sm={6}>
       <div className='border-wrapper h-100 border'>
         <H6 className='mb-3'>{AdditiveBorder}</H6>
         <div className='helper-common-box'>
           <div className='helper-box bg-light border'></div>
           <span>{Border}</span>
         </div>
         {additiveBorderData.map((data) => (
           <div className='helper-common-box' key={data.id}>
             <div className={`helper-box bg-light border-${data.borderClass}`}></div>
             <span>{data.text}</span>
           </div>
         ))}
       </div>
     </Col>
   );
}
export default AdditiveBorderCard;
