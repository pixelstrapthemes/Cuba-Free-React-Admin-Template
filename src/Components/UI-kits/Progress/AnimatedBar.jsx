import React from 'react';
import { AnimatedBarTitle } from '../../../Constant';
import { Card, CardBody, Col, Row } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { strippedAnimatedBarsData } from '../../../Data/UiKitsData/ProgressData';
import { ProgressBar } from '../../../AbstractElements';

const AnimatedBar = () => {
   return (
       <Col xl={6}>
       <Card>
         <CommonHeaderWithPara heading={AnimatedBarTitle} subTitle={<>The striped gradient can also be animated. Add <code>{".progress-bar-animated "}</code> to <code>{".progress-bar"}</code> to animate the stripes right to left via CSS3 animations.</>} />
         <CardBody className='progress-showcase'>
           <Row>
             <Col>
               {strippedAnimatedBarsData.map((data) => (
                 <ProgressBar key={data.id} color={data.color} value={data.value} animated/>
               ))}
             </Col>
           </Row>
         </CardBody>
       </Card>
     </Col>
   );
}
export default AnimatedBar;
