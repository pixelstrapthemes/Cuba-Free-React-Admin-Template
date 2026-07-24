import React, { useState } from "react";
import BorderTabsContent from "./BorderTabsContent";
import { Card, CardBody, Col, Nav, NavItem, NavLink } from "reactstrap";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";
import { BorderTabsTitle, Home, Href } from "../../../Constant";
import BorderTabsNavList from "./BorderTabsNavList";

const BorderTabs = () => {
  const [isActive, setIsActive] = useState(2);
  const activeHandle = (value) => {
    setIsActive(value);
  };
  return (
    <Col xxl={6}>
      <Card>
        <CommonHeaderWithPara
          heading={BorderTabsTitle}
          subTitle={<>Use the <code>{".nav-link"}</code> with <code>{".active"}</code> class. And hover effect added on bottom border styles.</>}
        />
        <CardBody className="border-tabs">
          <Nav className="border-tab mb-0" tabs>
            <NavItem>
              <NavLink
                href={Href}
                className={`nav-border txt-info tab-info pt-0 ${
                  isActive === 1 && "active"
                }`}
                onClick={() => activeHandle(1)}
              >
                <i className="icofont icofont-ui-home"></i>
                {Home}
              </NavLink>
            </NavItem>
            <BorderTabsNavList
              isActive={isActive}
              activeHandle={activeHandle}
            />
          </Nav>
          <BorderTabsContent isActive={isActive} />
        </CardBody>
      </Card>
    </Col>
  );
};
export default BorderTabs;
