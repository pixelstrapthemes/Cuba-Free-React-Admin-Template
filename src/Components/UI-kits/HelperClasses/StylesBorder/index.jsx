import { Card, CardBody, Col, Row } from 'reactstrap';
import { StyleText1, StyleText2, StylesBorders } from '../../../../Constant';
import CustomBorderCard from './CustomBorderCard';
import BorderColorCard from './BorderColorCard';
import BorderWidthCard from './BorderWidthCard';
import TextColorCard from './TextColorCard';
import CommonHeaderWithPara from '../../../../CommonComponent/CommonHeaderWithPara';

const StylesBorder = () => {
   return (
     <Col sm={12}>
       <Card>
         <CommonHeaderWithPara heading={StylesBorders} subTitle={<>{StyleText1} <code>{'border radius/border-color/border-width'}</code>.
              {StyleText2}</>} />
         <CardBody>
           <Row className='g-3'>
             <CustomBorderCard />
             <BorderColorCard />
             <BorderWidthCard/>
             <TextColorCard />
           </Row>
         </CardBody>
       </Card>
     </Col>
   );
}

export default StylesBorder;
