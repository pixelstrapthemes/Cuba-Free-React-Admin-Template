import React, { useState } from "react";
import { Card, CardBody, Col, Nav, NavLink } from "reactstrap";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";
import {
  Home,
  Href,
  Inbox,
  MaterialTabsTitle,
  Profile,
  Settings,
} from "../../../Constant";
import MaterialLeftTabsContent from "./MaterialLeftTabsContent";

const MaterialLeftTabs = () => {
  const [isActive, setIsActive] = useState(1);
  const activeHandle = (value) => {
    setIsActive(value);
  };
  return (
    <Col xxl={6}>
      <Card>
        <CommonHeaderWithPara
          heading={MaterialTabsTitle}
          subTitle={<>Use the <code>{".nav-link"}</code> with <code>{".active"}</code> class through jump another tabs.And <code>{"aria-orientation='vertical'"}</code> through change vertical tabs.</>}
        />
        <CardBody>
          <div className="tabs-responsive-side">
            <div className="material-wrapper">
              <div className="d-flex">
                <Nav className="flex-column nav-secondary border-tab nav-left material-left-wrapper">
                  <NavLink
                    className={`nav-effect ${isActive === 1 && "active"}`}
                    onClick={() => activeHandle(1)}
                    href={Href}
                  >
                    {Home}
                  </NavLink>
                  <NavLink
                    className={`nav-effect ${isActive === 2 && "active"}`}
                    onClick={() => activeHandle(2)}
                    href={Href}
                  >
                    {Profile}
                  </NavLink>
                  <NavLink
                    className={`nav-effect ${isActive === 3 && "active"}`}
                    onClick={() => activeHandle(3)}
                    href={Href}
                  >
                    {Inbox}
                  </NavLink>
                  <NavLink
                    className={`nav-effect ${isActive === 4 && "active"}`}
                    onClick={() => activeHandle(4)}
                    href={Href}
                  >
                    {Settings}
                  </NavLink>
                </Nav>
              </div>
              <div className="material-content">
                <MaterialLeftTabsContent isActive={isActive} />
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default MaterialLeftTabs;
