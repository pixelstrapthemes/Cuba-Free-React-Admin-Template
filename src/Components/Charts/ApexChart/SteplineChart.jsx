import { Card, CardBody, Col } from "reactstrap";
import CommonHeader from "../../../CommonComponent/CommonHeader";
import { SteplineChartTitle } from "../../../Constant";
import ReactApexChart from "react-apexcharts";
import { steplineChartData } from "../../../Data/ChartsData/ApexChartData";

export default function SteplineChart() {
  return (
    <Col sm={12} xl={6} className="box-col-6">
      <Card>
        <CommonHeader smallHeading={SteplineChartTitle} />
        <CardBody>
          <div id="stepline">
            <ReactApexChart type="line" height={350} options={steplineChartData.options} series={steplineChartData.series}/>
          </div>
        </CardBody>
      </Card>
    </Col>
  )
}
