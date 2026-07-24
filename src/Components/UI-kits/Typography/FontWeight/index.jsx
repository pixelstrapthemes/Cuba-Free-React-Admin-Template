import React from 'react';
import { Card, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../../CommonComponent/CommonHeaderWithPara';
import {FontWeightTitle} from '../../../../Constant';
import FontWeightTag from './FontWeightTag';

const FontWeight = () => {
   return (
     <Col sm={12}>
       <Card>
         <CommonHeaderWithPara heading={FontWeightTitle} subTitle={<>Using <code>{" f-w-*"}</code> class you can change the font weight.</>} />
         <FontWeightTag />
       </Card>
     </Col>
   );
}

export default FontWeight;
