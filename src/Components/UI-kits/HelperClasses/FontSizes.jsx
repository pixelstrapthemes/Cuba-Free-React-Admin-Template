import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { FontSizeBodyText, FontSizeText1, FontSizesTitle } from '../../../Constant';
import { fontSizesData } from '../../../Data/UiKitsData/HelperClassesData';

const FontSizes = () => {
   return (
     <Col sm={12}>
       <Card>
         <CommonHeaderWithPara heading={FontSizesTitle} subTitle={<>{FontSizeText1} <code>{'.f-* [14/16/18/20/22/24/26/28/30/32/34/36/38/40]'}</code>.</>} />
         <CardBody>
           <div className='gradient-border'>
             <div className='font-wrapper border'>
               <div className='f-14'>{FontSizeBodyText}</div>
             </div>
             {fontSizesData.map((data) => (
               <div className='font-wrapper border' key={data.id}>
                 <div className={`f-${data.sizeClass}`}>{data.text}</div>
               </div>
             ))}
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default FontSizes;
