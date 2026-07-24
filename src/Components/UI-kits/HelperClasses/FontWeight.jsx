import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { FontWeightText, FontWeightText1, FontWeightTitle } from '../../../Constant';
import { fontWeightData } from '../../../Data/UiKitsData/HelperClassesData';

const FontWeight = () => {
   return (
     <Col xl={6}>
       <Card className='height-equal'>
         <CommonHeaderWithPara heading={FontWeightTitle} subTitle={<>{FontWeightText1} <code>{'.f-w-* [100/300/400/600/700/900]'}</code>.</>} />
         <CardBody>
           <div className='helper-common-box'>
             <div className='f-w-100'>{FontWeightText}</div>
           </div>
           {fontWeightData.map((data) => (
             <div className='helper-common-box' key={data.id}>
               <div className={`f-w-${data.textWeight}`}>{data.text}</div>
             </div>
           ))}
         </CardBody>
       </Card>
     </Col>
   );
}
export default FontWeight;
