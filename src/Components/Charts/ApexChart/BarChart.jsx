import { Card, CardBody, Col } from "reactstrap";
import CommonHeader from "../../../CommonComponent/CommonHeader";
import { BarChartTitle } from "../../../Constant";
import ReactApexChart from "react-apexcharts";
import { barChartData } from "../../../Data/ChartsData/ApexChartData";

export default function BarChart() {
  return (
    <Col sm={12} xl={6} className="box-col-6">
      <Card>
        <CommonHeader smallHeading={BarChartTitle} />
        <CardBody>
          <div id="basic-bar">
            <ReactApexChart type="bar" height={350} options={barChartData.options} series={barChartData.series}/>
          </div>
        </CardBody>
      </Card>
    </Col>
  )
}
