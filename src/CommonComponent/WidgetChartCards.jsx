import { Card, CardBody } from "reactstrap";
import ReactApexChart from "react-apexcharts";
import { H4 } from "../AbstractElements";

export default function WidgetChartCards({ data, cardClass }) {
  return (
    <Card className={`widget-1 widget-with-chart ${cardClass ? cardClass : ""}`}>
      <CardBody>
        <div>
          <H4 className="mb-1">
            {data.total}
            {"k"}
          </H4>
          <span className="f-light">{data.title}</span>
        </div>
        <div className={data.chartCss}>
          <ReactApexChart type={data.chart.options.chart.type} options={data.chart.options} series={data.chart.series} width={data.chart.options.chart.width} height={data.chart.options.chart.height} />
        </div>
      </CardBody>
    </Card>
  );
}
