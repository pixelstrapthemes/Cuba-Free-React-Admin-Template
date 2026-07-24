import { Card, CardBody, Col } from "reactstrap";
import CommonHeader from "../../../CommonComponent/CommonHeader";
import { MixedChartTitle } from "../../../Constant";
import ReactApexChart from "react-apexcharts";
import { mixedChartData } from "../../../Data/ChartsData/ApexChartData";

export default function MixedChart() {
  return (
    <Col sm={12} xl={12} className="box-col-12">
      <Card>
        <CommonHeader smallHeading={MixedChartTitle} />
        <CardBody>
          <div id="mixedchart">
            <ReactApexChart type="line" height={350} options={mixedChartData.options} series={mixedChartData.series}/>
          </div>
        </CardBody>
      </Card>
    </Col>
  )
}
