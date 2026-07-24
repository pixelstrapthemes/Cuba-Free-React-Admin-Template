import React, { useState } from "react";
import {
  Card,
  CardBody,
  Col,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
} from "reactstrap";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";
import {
  Balloons,
  Cake,
  HeadingDropdownPara,
  HeadingDropdownTitle,
  Href,
  Party,
  PartyList,
} from "../../../Constant";

const HeadingDropdown = () => {
  const [dropdown, setDropdown] = useState(false);
  const dropdownToggle = () => setDropdown(!dropdown);
  return (
    <Col xl={4} sm={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara
          heading={HeadingDropdownTitle}
          subTitle={HeadingDropdownPara}
        />
        <CardBody className="rtl-dropdown heading-dropdown">
          <div className="common-flex">
            <div className="btn-group">
              <Dropdown isOpen={dropdown} toggle={dropdownToggle}>
                <DropdownToggle caret color="success" className="rounded-pill">
                  {Party}
                </DropdownToggle>
                <DropdownMenu className="dropdown-block">
                  <DropdownItem className="fw-bold fs-6" href={Href}>
                    {PartyList}
                  </DropdownItem>
                  <DropdownItem href={Href}>{Balloons}</DropdownItem>
                  <DropdownItem href={Href}>{Cake}</DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default HeadingDropdown;
