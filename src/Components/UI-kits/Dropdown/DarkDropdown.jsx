import React, { useState } from "react";
import { Card, CardBody, Col, Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from "reactstrap";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";
import { DarkDropdownTitle, DarkMoon, DarkNight, DarkOwl, Href, Nightfall } from "../../../Constant";

const DarkDropdown = () => {
  const [dropdown, setDropdown] = useState(false);
  const dropdownToggle = () => setDropdown(!dropdown);
  return (
    <Col xl={4} sm={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara
          heading={DarkDropdownTitle}
          subTitle={
            <>
              <code>{".dropdown-menu-dark"}</code> class through make dark mode.
            </>
          }
        />
        <CardBody className="dropdown-basic m-0 rtl-dropdown dark-dropdown1">
          <div className="common-flex dark-dropdown">
            <Dropdown isOpen={dropdown} toggle={dropdownToggle}>
              <DropdownToggle caret color="dark">
                {DarkNight}
              </DropdownToggle>
              <DropdownMenu className="dropdown-block dropdown-menu-dark">
                <DropdownItem href={Href} active>
                  {DarkMoon}
                </DropdownItem>
                <DropdownItem href={Href}>{DarkOwl}</DropdownItem>
                <DropdownItem href={Href}>{Nightfall}</DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default DarkDropdown;
