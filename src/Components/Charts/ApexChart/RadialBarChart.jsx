import { Card, CardBody, Col } from "reactstrap";
import CommonHeader from "../../../CommonComponent/CommonHeader";
import { RadialBarChartTitle } from "../../../Constant";
import ReactApexChart from "react-apexcharts";
import { radialBarChartData } from "../../../Data/ChartsData/ApexChartData";

export default function RadialBarChart() {
  return (
    <Col sm={12} xl={6} className="box-col-6">
      <Card>
        <CommonHeader smallHeading={RadialBarChartTitle} />
        <CardBody>
          <div id="circlechart">
            <ReactApexChart type="radialBar" height={350} options={radialBarChartData.options} series={radialBarChartData.series} />
          </div>
        </CardBody>
      </Card>
    </Col>
  )
}
