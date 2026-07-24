import { Col } from 'reactstrap';
import { H6 } from '../../../../AbstractElements';
import { DarkBackground, PrimaryBorder } from '../../../../Constant';
import { darkBackGroundData } from '../../../../Data/UiKitsData/HelperClassesData';

const DarkBackgroundCard = () => {
   return (
     <Col xl={4} sm={6}>
       <div className='border-wrapper h-100 border'>
         <H6 className='mb-3'>{DarkBackground}</H6>
         <div className='helper-common-box'>
           <div className='helper-box bg-primary'></div>
           <span>{PrimaryBorder} </span>
         </div>
         {darkBackGroundData.map((data) => (
           <div className='helper-common-box' key={data.id}>
             <div className={`helper-box bg-${data.bgColor}`}></div>
             <span>{data.text}</span>
           </div>
         ))}
       </div>
     </Col>
   );
}
export default DarkBackgroundCard;
