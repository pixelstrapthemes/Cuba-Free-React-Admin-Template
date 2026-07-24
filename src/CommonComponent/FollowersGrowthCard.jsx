import { Card, CardBody, Col } from "reactstrap";
import ReactApexChart from "react-apexcharts";
import CommonHeaderWithDropDown from "./CommonHeaderDropdown";
import { growthChartData } from "../Data/DashboardsData/ChartData";
import { FollowersGrowthTitle, WeeklyMonDropdown } from "../Constant";

export default function FollowersGrowthCard({height,headerClass,bodyClass}) {
  return (
    <Col xl={12}>
      <Card className="growth-wrap">
        <CommonHeaderWithDropDown dropDownClass="icon-dropdown" end={true} headerClassName={headerClass} heading={FollowersGrowthTitle} dropDownIcon={true} dropDownList={WeeklyMonDropdown}/>
        <CardBody className={bodyClass?bodyClass:''}>
          <div className="growth-wrapper">
            <ReactApexChart type="line" height={height} options={growthChartData.options} series={growthChartData.series}/>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
}
