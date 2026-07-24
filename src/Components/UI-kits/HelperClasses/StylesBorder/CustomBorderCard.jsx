import { Col } from 'reactstrap';
import { H6 } from '../../../../AbstractElements';
import { CustomBorder } from '../../../../Constant';
import { customBorderData } from '../../../../Data/UiKitsData/HelperClassesData';

const CustomBorderCard = () => {
   return (
     <Col xxl={3} sm={6}>
       <div className='border-wrapper h-100 alert-light-light dark-helper'>
         <H6 className='mb-3'>{CustomBorder}</H6>
         <div className='helper-common-box'>
           <div className='helper-box b-r-0 bg-light border'></div>
           <span>{'.b-r-0'}</span>
         </div>
         {customBorderData.map((data) => (
           <div className='helper-common-box' key={data.id}>
             <div className={`helper-box b-r-${data.borderClass} bg-light border`}></div>
             <span>{data.border}</span>
           </div>
         ))}
       </div>
     </Col>
   );
}
export default CustomBorderCard;
