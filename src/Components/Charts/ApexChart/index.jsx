import { Fragment } from "react";
import { Breadcrumbs } from "../../../AbstractElements";
import { ApexChartTitle, ChartsTitle } from "../../../Constant";
import { Container, Row } from "reactstrap";
import BasicAreaChart from "./BasicAreaChart";
import AreaSpalineChart from "./AreaSpalineChart";
import BarChart from "./BarChart";
import ColumnChart from "./ColumnChart";
import BubbleChart from "./BubbleChart";
import SteplineChart from "./SteplineChart";
import ColumnAnnotations from "./ColumnAnnotations";
import PieChart from "./PieChart";
import DonutChart from "./DonutChart";
import MixedChart from "./MixedChart";
import CandlestickChart from "./CandlestickChart";
import RadarChart from "./RadarChart";
import RadialBarChart from "./RadialBarChart";

export default function ApexChartContainer() {
  return (
    <Fragment>
      <Breadcrumbs pageTitle={ApexChartTitle} parent={ChartsTitle} title={ApexChartTitle}/>
      <Container fluid>
        <Row>
          <BasicAreaChart/>
          <AreaSpalineChart/>
          <BarChart/>
          <ColumnChart/>
          <BubbleChart/>
          <SteplineChart/>
          <ColumnAnnotations/>
          <PieChart/>
          <DonutChart/>
          <MixedChart/>
          <CandlestickChart/>
          <RadarChart/>
          <RadialBarChart/>
        </Row>
      </Container>
    </Fragment>
  );
}
