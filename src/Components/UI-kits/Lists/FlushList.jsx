import React from "react";
import { Card, CardBody, Col } from "reactstrap";
import {
  FlushListItems,
  FlushListsTitle,
  PRODUCT,
} from "../../../Constant";
import { LI, UL } from "../../../AbstractElements";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";

const FlushList = () => {
  return (
    <Col xl={4} md={12}>
      <Card>
        <CommonHeaderWithPara
          heading={FlushListsTitle}
          subTitle={<>Use <code>{".list-group-flush"}</code> to remove some borders and rounded corners to render list group items.</>}
        />
        <CardBody>
          <UL className="list-group-flush main-list-wrapper">
            <LI>
              <i className="icofont icofont-arrow-right"> </i>
              {PRODUCT}
            </LI>
            {FlushListItems.map((item, i) => (
              <LI key={i}>
                <i className="icofont icofont-arrow-right"> </i>
                {item}
              </LI>
            ))}
          </UL>
        </CardBody>
      </Card>
    </Col>
  );
};
export default FlushList;
