import { Card, CardBody, Col } from "reactstrap";
import CommonHeader from "../../../CommonComponent/CommonHeader";
import ReactApexChart from "react-apexcharts";
import { BubbleChartTitle } from "../../../Constant";
import { bubbleChartData } from "../../../Data/ChartsData/ApexChartData";

export default function BubbleChart() {
  return (
    <Col sm={12} xl={6} className="box-col-12">
      <Card>
        <CommonHeader smallHeading={BubbleChartTitle} />
        <CardBody>
          <div id="chart-bubble">
            <ReactApexChart type="bubble" height={350} options={bubbleChartData.options} series={bubbleChartData.series}/>
          </div>
        </CardBody>
      </Card>
    </Col>
  )
}
