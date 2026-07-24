import React from 'react';
import { Card, CardBody, Col, Row } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { StrippedBarTitle } from '../../../Constant';
import { ProgressBar } from '../../../AbstractElements';
import { strippedAnimatedBarsData } from '../../../Data/UiKitsData/ProgressData';

const StrippedBar = () => {
   return (
     <Col xl={6}>
       <Card>
         <CommonHeaderWithPara heading={StrippedBarTitle} subTitle={<>Add <code>{".progress-bar-striped"}</code> to any <code>{".progress-bar"}</code> to apply a stripe via CSS gradient over the progress bar's background color Using CSS Effects.</>} />
         <CardBody className='progress-showcase'>
           <Row>
             <Col>
               {strippedAnimatedBarsData.map((data) => (
                 <ProgressBar key={data.id} color={data.color} value={data.value} striped />
               ))}
             </Col>
           </Row>
         </CardBody>
       </Card>
     </Col>
   );
}
export default StrippedBar;
