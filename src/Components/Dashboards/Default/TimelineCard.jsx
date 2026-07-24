import React from 'react';
import ReactApexChart from 'react-apexcharts';
import { Card, CardBody, Col } from 'reactstrap';
import { DailyDropdown, Timeline } from '../../../Constant';
import { timeLineChart } from '../../../Data/DashboardsData/ChartData';
import CommonHeaderWithDropDown from '../../../CommonComponent/CommonHeaderDropdown';

const TimelineCard = () => {
   return (
     <Col xxl={4} md={6} className='box-col-6'>
       <Card>
         <CommonHeaderWithDropDown divClass="card-header-right-icon" end={true} dropDownTitle='Today' headerClassName='card-no-border' heading={Timeline} dropDownList={DailyDropdown} caret={true} />
         <CardBody className='pt-0'>
           <div className='schedule-container'>
             <ReactApexChart type='rangeBar' height={355} options={timeLineChart.options} series={timeLineChart.series} />
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default TimelineCard;
