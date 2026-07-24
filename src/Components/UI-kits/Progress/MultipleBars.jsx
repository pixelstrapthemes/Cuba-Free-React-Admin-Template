import React from 'react';
import { Card, CardBody, Col, Row } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { MultipleBarsPara, MultipleBarsTitle } from '../../../Constant';
import { ProgressBar } from '../../../AbstractElements';
import { multiBarData1, multiBarData2 } from '../../../Data/UiKitsData/ProgressData';

const MultipleBars = () => {
   return (
     <Col xl={6}>
       <Card>
         <CommonHeaderWithPara heading={MultipleBarsTitle} subTitle={MultipleBarsPara} />
         <CardBody className='progress-showcase'>
           <Row>
             <Col>
               <ProgressBar multi>
                 {multiBarData1.map((data) => (
                   <ProgressBar key={data.id} value={data.value} color={data.color} bar />
                 ))}
               </ProgressBar>
               <ProgressBar multi>
                 {multiBarData2.map((data) => (
                   <ProgressBar key={data.id} value={data.value} color={data.color} bar />
                 ))}
               </ProgressBar>
             </Col>
           </Row>
         </CardBody>
       </Card>
     </Col>
   );
}
export default MultipleBars;
