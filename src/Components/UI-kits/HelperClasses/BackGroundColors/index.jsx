import { Card, CardBody, Col, Row } from 'reactstrap';
import CommonHeaderWithPara from '../../../../CommonComponent/CommonHeaderWithPara';
import { And, BackGroundColorText, BackgroundColors, UseTheText } from '../../../../Constant';
import DarkBackgroundCard from './DarkBackgroundCard';
import LightBackGroundCard from './LightBackGroundCard';
import ExtendedBackGroundCard from './ExtendedBackGroundCard';

const BackGroundColor = () => {
   return (
     <Col sm={12}>
       <Card>
         <CommonHeaderWithPara heading={BackgroundColors} subTitle={<>{UseTheText} <code>{'.bg-*'}</code> {And}
            <code>{'.alert-light-* '}</code> {BackGroundColorText} </>} />
         <CardBody>
           <Row className='g-3'>
             <DarkBackgroundCard />
             <LightBackGroundCard />
             <ExtendedBackGroundCard />
           </Row>
         </CardBody>
       </Card>
     </Col>
   );
}
export default BackGroundColor;
