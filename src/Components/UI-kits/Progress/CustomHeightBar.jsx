import React from 'react';
import { Card, CardBody, Col, Row } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { CustomHeightTitle } from '../../../Constant';
import { ProgressBar } from '../../../AbstractElements';

const CustomHeightBar = () => {
   return (
     <Card>
       <CommonHeaderWithPara heading={CustomHeightTitle} subTitle={<>Set a height value on the <code>{".progress-bar"}</code> so if you change that value the outer <code>{".progress"}</code> will automatically resize accordingly.</>} />
       <CardBody className='progress-showcase'>
         <Row>
           <Col>
             <ProgressBar color='primary' value='25' style={{ height: '1px' }} />
             <ProgressBar color='warning' value='50' style={{ height: '5px' }} />
             <ProgressBar color='danger' value='75' style={{ height: '11px' }} />
             <ProgressBar color='info' value='100' style={{ height: '19px' }} />
           </Col>
         </Row>
       </CardBody>
     </Card>
   );
}
export default CustomHeightBar;
