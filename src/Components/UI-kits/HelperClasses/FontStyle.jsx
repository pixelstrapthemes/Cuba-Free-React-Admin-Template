import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { AllTextColorsBodyText1, FontStyleBodyEndText, FontStyleStrongText, FontStyleText1, FontStyleTitle } from '../../../Constant';
import { P } from '../../../AbstractElements';
import { fontStyleData } from '../../../Data/UiKitsData/HelperClassesData';

const FontStyle = () => {
   return (
     <Col xl={6}>
       <Card className='height-equal'>
         <CommonHeaderWithPara heading={FontStyleTitle} subTitle={<>{FontStyleText1} <code>{'.f-s-*[normal/italic/oblique/initial/inherit]'}</code>.</>} />
         <CardBody>
           <P className='f-s-normal'>
             {AllTextColorsBodyText1}
             <strong>{FontStyleStrongText}</strong> {FontStyleBodyEndText}
           </P>
           {fontStyleData.map((data) => (
             <P className={`f-s-${data.paraClass}`} key={data.id}>
               {data.text} <strong>{data.strongText}</strong> {data.text2}
             </P>
           ))}
         </CardBody>
       </Card>
     </Col>
   );
}
export default FontStyle;
