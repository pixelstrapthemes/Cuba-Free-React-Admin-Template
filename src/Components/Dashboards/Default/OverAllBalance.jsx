import React from 'react';
import { Card, CardBody, Col, Row } from 'reactstrap';
import { OverallBalance } from '../../../Constant';
import BalanceCard from './BalanceCard';
import BalanceChart from './BalanceChart';
import CommonHeader from '../../../CommonComponent/CommonHeader';

const OverAllBalance = () => {
   return (
     <Col xxl={8} lg={12} className='box-col-12'>
       <Card>
         <CommonHeader headerClassName='card-no-border' smallHeading={OverallBalance} />
         <CardBody className='pt-0'>
           <Row className='m-0 overall-card'>
             <BalanceChart />
             <Col xl={3} md={12} sm={5} className='p-0'>
               <BalanceCard />
             </Col>
           </Row>
         </CardBody>
       </Card>
     </Col>
   );
}
export default OverAllBalance;
