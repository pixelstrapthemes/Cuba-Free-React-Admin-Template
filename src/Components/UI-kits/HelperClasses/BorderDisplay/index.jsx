import React from 'react';
import { Card, CardBody, Col, Row } from 'reactstrap';
import CommonHeaderWithPara from '../../../../CommonComponent/CommonHeaderWithPara';
import { BorderDisplayPara, BordersDisplays } from '../../../../Constant';
import AdditiveBorderCard from './AdditiveBorderCard';
import SubtractiveBorderCard from './SubtractiveBorderCard';
import AdditiveRadiusCard from './AdditiveRadiusCard';

const BorderDisplay = () => {
   return (
     <Col sm={12}>
       <Card>
         <CommonHeaderWithPara heading={BordersDisplays} subTitle={BorderDisplayPara} />
         <CardBody>
           <Row className='g-3'>
            <AdditiveBorderCard />
             <SubtractiveBorderCard/>
             <AdditiveRadiusCard />
           </Row>
         </CardBody>
       </Card>
     </Col>
   );
}

export default BorderDisplay;
