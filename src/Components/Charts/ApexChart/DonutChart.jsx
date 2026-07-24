import { Card, CardBody, Col } from "reactstrap";
import { DonutChartTitle } from "../../../Constant";
import CommonHeader from "../../../CommonComponent/CommonHeader";
import ReactApexChart from "react-apexcharts";
import { donutChartData } from "../../../Data/ChartsData/ApexChartData";

export default function DonutChart() {
  return (
    <Col sm={12} xl={6} className="box-col-6">
      <Card>
        <CommonHeader smallHeading={DonutChartTitle} />
        <CardBody className="apex-chart">
          <div id="donutchart">
            <ReactApexChart type="donut" width={380} options={donutChartData.options} series={donutChartData.series}/>
          </div>
        </CardBody>
      </Card>
    </Col>
  )
}
