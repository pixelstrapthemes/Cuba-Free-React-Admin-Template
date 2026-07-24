import { Col } from 'reactstrap';
import { H6 } from '../../../../AbstractElements';
import { PrimaryText, TextBox, TextColors } from '../../../../Constant';
import { textColorData } from '../../../../Data/UiKitsData/HelperClassesData';

const TextColorCard = () => {
   return (
     <Col xxl={3} sm={6}>
       <div className='border-wrapper alert-light-light h-100 dark-helper'>
         <H6 className='mb-3'>{TextColors}</H6>
         <div className='helper-common-box'>
           <div className='helper-box helper-text border txt-primary'>{TextBox}</div>
           <span>{PrimaryText}</span>
         </div>
         {textColorData.map((data) => (
           <div className='helper-common-box' key={data.id}>
             <div className={`helper-box helper-text border txt-${data.textColor} ${data.class ? data.class: ''}`}>{TextBox}</div>
             <span>{data.text}</span>
           </div>
         ))}
       </div>
     </Col>
   );
}
export default TextColorCard;
