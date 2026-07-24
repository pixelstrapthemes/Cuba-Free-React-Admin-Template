import React from 'react';
import { Card, CardBody,Col} from 'reactstrap';
import { DailyDropdown, RecentSales } from '../../../Constant';
import RecentSalesTable from './RecentSalesTable';
import CommonHeaderWithDropDown from '../../../CommonComponent/CommonHeaderDropdown';

const RecentSalesCard = () => {
   return (
     <Col xxl={4} md={6} className='appointment-sec box-col-6'>
       <div className='appointment'>
         <Card>
           <CommonHeaderWithDropDown divClass="card-header-right-icon" end={true} dropDownTitle='Today' headerClassName='card-no-border' heading={RecentSales} dropDownList={DailyDropdown} caret={true}/>
           <CardBody className='pt-0'>
             <RecentSalesTable />
           </CardBody>
         </Card>
       </div>
     </Col>
   );
}
export default RecentSalesCard;
