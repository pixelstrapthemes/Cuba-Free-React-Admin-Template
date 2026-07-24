import { Card, CardBody, Col } from "reactstrap";
import CommonHeader from "../../../CommonComponent/CommonHeader";
import { RadarChartTitle } from "../../../Constant";
import ReactApexChart from "react-apexcharts";
import { radarChartData } from "../../../Data/ChartsData/ApexChartData";

export default function RadarChart() {
  return (
    <Col sm={12} xl={6} className="box-col-6">
      <Card>
        <CommonHeader smallHeading={RadarChartTitle} />
        <CardBody>
          <div id="radarchart">
            <ReactApexChart type="radar" height={350} options={radarChartData.options} series={radarChartData.series} />
          </div>
        </CardBody>
      </Card>
    </Col>
  )
}
