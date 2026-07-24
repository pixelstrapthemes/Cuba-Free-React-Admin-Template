import React from "react";
import { Card, CardBody, Col } from "reactstrap";
import {
  ActiveListsItems,
  ActiveListsTitle,
  UiKits,
} from "../../../Constant";
import { LI, UL } from "../../../AbstractElements";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";

const ActiveList = () => {
  return (
    <Col xl={4} md={6}>
      <Card>
        <CommonHeaderWithPara
          heading={ActiveListsTitle}
          subTitle={<>Use <code>{".active"}</code> to a <code>{".list-group-item"}</code> to indicate the current active.</>}
        />
        <CardBody>
          <UL className="main-list-wrapper">
            <LI className="active bg-warning-light">
              <i className="icofont icofont-arrow-right"> </i>
              {UiKits}
            </LI>
            {ActiveListsItems.map((item, i) => (
              <LI key={i}>
                <i className="icofont icofont-arrow-right"></i>
                {item}
              </LI>
            ))}
          </UL>
        </CardBody>
      </Card>
    </Col>
  );
};
export default ActiveList;
