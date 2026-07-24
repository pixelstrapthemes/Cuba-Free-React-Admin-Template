import { Card, CardBody, Col } from "reactstrap";
import CommonHeader from "../../../CommonComponent/CommonHeader";
import { PieChartTitle } from "../../../Constant";
import ReactApexChart from "react-apexcharts";
import { pieChartData } from "../../../Data/ChartsData/ApexChartData";

export default function PieChart() {
  return (
    <Col sm={12} xl={6} className="box-col-6">
      <Card>
        <CommonHeader smallHeading={PieChartTitle} />
        <CardBody className="apex-chart">
          <div id="piechart">
            <ReactApexChart type="pie" width={380} options={pieChartData.options} series={pieChartData.series}/>
          </div>
        </CardBody>
      </Card>
    </Col>
  )
}
