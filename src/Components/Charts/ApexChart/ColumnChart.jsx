import { Card, CardBody, Col } from "reactstrap";
import CommonHeader from "../../../CommonComponent/CommonHeader";
import { ColumnChartTitle } from "../../../Constant";
import ReactApexChart from "react-apexcharts";
import { columnChartData } from "../../../Data/ChartsData/ApexChartData";

export default function ColumnChart() {
  return (
    <Col sm={12} xl={6} className="box-col-6">
      <Card>
        <CommonHeader smallHeading={ColumnChartTitle} />
        <CardBody>
          <div id="column-chart">
            <ReactApexChart type="bar" height={350} options={columnChartData.options} series={columnChartData.series}/>
          </div>
        </CardBody>
      </Card>
    </Col>
  )
}
