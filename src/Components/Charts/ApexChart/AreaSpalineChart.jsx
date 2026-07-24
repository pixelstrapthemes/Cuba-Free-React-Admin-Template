import { Card, CardBody, Col } from "reactstrap";
import CommonHeader from "../../../CommonComponent/CommonHeader";
import { AreaSpalineChartTitle } from "../../../Constant";
import { areaSpalineChartData } from "../../../Data/ChartsData/ApexChartData";
import ReactApexChart from "react-apexcharts";

export default function AreaSpalineChart() {
  return (
    <Col sm={12} xl={6} className="box-col-6">
      <Card>
        <CommonHeader smallHeading={AreaSpalineChartTitle} />
        <CardBody>
          <div id="area-spaline">
            <ReactApexChart type="area" height={350} options={areaSpalineChartData.options} series={areaSpalineChartData.series}/>
          </div>
        </CardBody>
      </Card>
    </Col>
  )
}
