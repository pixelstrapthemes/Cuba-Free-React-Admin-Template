import { Card, CardBody, Col } from "reactstrap";
import CommonHeaderWithDropDown from "./CommonHeaderDropdown";
import { H5, LI, UL } from "../AbstractElements";
import { TotalUsersTitle, WeeklyMonDropdown } from "../Constant";

export default function TotalUsersCard({ data, bodyClass, headerClass }) {
  return (
    <Col xl={12}>
      <Card className="count-users">
        <CommonHeaderWithDropDown dropDownClass="icon-dropdown" end={true} headerClassName={headerClass} dropDownIcon={true} heading={TotalUsersTitle} dropDownList={WeeklyMonDropdown} />
        <CardBody className={bodyClass}>
          <UL className="user-list simple-list flex-row">
            {data.map((data, i) => (
              <LI key={i}>
                <div className={`user-icon ${data.color}`}>
                  <div className="user-box">
                    <span className={`font-${data.color}`}>{data.icon}</span>
                  </div>
                </div>
                <div>
                  <H5 className="mb-1">{data.rate}</H5>
                  <span className={`font-${data.grosColor} d-flex align-items-center`}>
                    <i className={`icon-arrow-${data.grosIcon} icon-rotate me-1`}> </i>
                    <span className="f-w-500">{data.gros}</span>
                  </span>
                </div>
              </LI>
            ))}
          </UL>
        </CardBody>
      </Card>
    </Col>
  );
}
