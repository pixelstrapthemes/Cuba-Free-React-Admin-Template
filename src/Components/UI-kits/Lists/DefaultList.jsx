import React from "react";
import { Card, CardBody, Col } from "reactstrap";
import {
  DefaultListItems,
  DefaultListsTitle,
  LogoDesign,
} from "../../../Constant";
import { LI, UL } from "../../../AbstractElements";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";

const DefaultList = () => {
  return (
    <Col xl={4} md={6}>
      <Card>
        <CommonHeaderWithPara
          heading={DefaultListsTitle}
          subTitle={<>Use the <code>{".list-group"}</code> define the list of items. and used <code>{".list-group-item"}</code> to indicate the current content.</>        }
        />
        <CardBody>
          <UL className="main-list-wrapper">
            <LI>
              <i className="icofont icofont-arrow-right"></i>
              {LogoDesign}
            </LI>
            {DefaultListItems.map((item, i) => (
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
export default DefaultList;
