import React from 'react';
import { Card, CardBody, Col, Row } from 'reactstrap';
import CommonHeaderWithPara from '../../../../CommonComponent/CommonHeaderWithPara';
import { CubaCustomModalPara, CubaCustomModalTitle } from '../../../../Constant';
import ProfileModal from './ProfileModal';
import ResultModal from './ResultModal';
import BalanceModal from './BalanceModal';

const CubaCustomModal = () => {
   return (
     <Col sm={12}>
       <Card>
       <CommonHeaderWithPara heading={CubaCustomModalTitle} subTitle={CubaCustomModalPara}/>
         <CardBody>
           <Row className='g-3'>
             <ProfileModal />
             <ResultModal />
             <BalanceModal />
           </Row>
         </CardBody>
       </Card>
     </Col>
   );
}
export default CubaCustomModal;
