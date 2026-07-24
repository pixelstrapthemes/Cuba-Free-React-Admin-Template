import { Card, CardBody, Col } from "reactstrap";
import CommonHeader from "../../../CommonComponent/CommonHeader";
import { CandlestickChartTitle } from "../../../Constant";
import ReactApexChart from "react-apexcharts";
import { candlestickChartData } from "../../../Data/ChartsData/ApexChartData";

export default function CandlestickChart() {
  return (
    <Col sm={12} xl={12} className="box-col-12">
      <Card>
        <CommonHeader smallHeading={CandlestickChartTitle} />
        <CardBody>
          <div id="candlestick">
            <ReactApexChart type="candlestick" height={350} options={candlestickChartData.options} series={candlestickChartData.series} />
          </div>
        </CardBody>
      </Card>
    </Col>
  );
}
