import { Card, CardBody, Col, Row } from 'reactstrap';
import ReactApexChart from 'react-apexcharts';
import { RecentOrdersTitle, WeeklyMonDropdown } from '../../../Constant';
import OrderContent from './OrderContent';
import { recentOrderChart } from '../../../Data/DashboardsData/ChartData';
import CommonHeaderWithDropDown from '../../../CommonComponent/CommonHeaderDropdown';

const RecentOrders = () => {
   return (
     <Col xxl={4} xl={7} md={6} sm={5} className='box-col-6'>
       <Card className='height-equal'>
         <CommonHeaderWithDropDown dropDownClass="icon-dropdown" divClass="card-header-right-icon" end={true} headerClassName='card-no-border' heading={RecentOrdersTitle} dropDownIcon={true} dropDownList={WeeklyMonDropdown}/>
         <CardBody className='pt-0'>
           <Row className='recent-wrapper'>
             <Col xl={6}>
               <div className='recent-chart'>
                 <ReactApexChart type='radialBar' height={290} options={recentOrderChart.options} series={recentOrderChart.series} />
               </div>
             </Col>
             <Col xl={6}>
               <OrderContent />
             </Col>
           </Row>
         </CardBody>
       </Card>
     </Col>
   );
}
export default RecentOrders;
