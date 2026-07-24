import { Card, CardBody, Col } from "reactstrap";
import CommonHeader from "../../../CommonComponent/CommonHeader";
import { BasicAreaChartTitle } from "../../../Constant";
import ReactApexChart from "react-apexcharts";
import { basicAreaChartData } from "../../../Data/ChartsData/ApexChartData";

export default function BasicAreaChart() {
  return (
    <Col sm={12} xl={6} className="box-col-6">
      <Card>
        <CommonHeader smallHeading={BasicAreaChartTitle} />
        <CardBody>
          <div id="basic-apex">
            <ReactApexChart type="area" height={350} options={basicAreaChartData.options} series={basicAreaChartData.series}/>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
}
