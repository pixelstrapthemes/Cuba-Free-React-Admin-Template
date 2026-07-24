import React from 'react';
import { currencyChartData } from '../../../Data/DashboardsData/ChartData';
import ReactApexChart from 'react-apexcharts';
import BalanceData from './BalanceData';
import { CardBody, Col, Row } from 'reactstrap';

const BalanceChart = () => {
   return (
     <Col xl={9} md={12} sm={7} className='p-0'>
       <div className='chart-right'>
         <Row>
           <Col xl={12}>
             <CardBody className='p-0'>
               <BalanceData />
               <div className='current-sale-container'>
                 <ReactApexChart type='bar' height={300} options={currencyChartData.options} series={currencyChartData.series} />
               </div>
             </CardBody>
           </Col>
         </Row>
       </div>
     </Col>
   );
}

export default BalanceChart;
