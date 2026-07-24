import { Card, CardBody, Col } from "reactstrap";
import CommonHeader from "../../../CommonComponent/CommonHeader";
import { ColumnChartTitle } from "../../../Constant";
import ReactApexChart from "react-apexcharts";
import { columnAnnotationsData } from "../../../Data/ChartsData/ApexChartData";

export default function ColumnAnnotations() {
  return (
    <Col sm={12} xl={12} className="box-col-6">
      <Card>
        <CommonHeader smallHeading={ColumnChartTitle} />
        <CardBody>
          <div id="annotationchart">
            <ReactApexChart type="line" height={350} options={columnAnnotationsData.options} series={columnAnnotationsData.series}/>
          </div>
        </CardBody>
      </Card>
    </Col>
  )
}
