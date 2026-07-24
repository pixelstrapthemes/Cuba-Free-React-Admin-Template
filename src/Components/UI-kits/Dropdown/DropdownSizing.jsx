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
  DropdownSizingTitle,
  ExtraExtraSmall,
  ExtraSmallButton,
  Href,
  LargeButton,
  MediumButton,
  SmallButton,
  VeryLargeButton,
  VerySmallButton,
} from "../../../Constant";

const DropdownSizing = () => {
  const [dropdowns, setDropdowns] = useState({
    dropdown: false,
    dropdown1: false,
  });
  const toggleDropdown = (dropdownName) => {
    setDropdowns((prevDropdowns) => ({
      ...prevDropdowns,
      [dropdownName]: !prevDropdowns[dropdownName],
    }));
  };
  return (
    <Col md={6}>
      <Card>
        <CommonHeaderWithPara
          heading={DropdownSizingTitle}
          subTitle={<>When the <code>{".show "}</code> class starts, dropdown appears. And <code>{"[.btn-lg/.btn-sm]"}</code> class through button size changed.</>}
        />
        <CardBody className="rtl-dropdown">
          <div className="common-flex basic-dropdown1">
            <div className="btn-group">
              <Dropdown
                isOpen={dropdowns.dropdown}
                toggle={() => toggleDropdown("dropdown")}
                direction="down"
              >
                <DropdownToggle caret color="info" className="light btn-lg">
                  {LargeButton}
                </DropdownToggle>
                <DropdownMenu className="dropdown-block">
                  <DropdownItem href={Href}>{SmallButton}</DropdownItem>
                  <DropdownItem href={Href}>{MediumButton}</DropdownItem>
                  <DropdownItem href={Href}>{LargeButton}</DropdownItem>
                  <DropdownItem divider />
                  <DropdownItem href={Href}>{VeryLargeButton}</DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>
            <div className="btn-group">
              <Dropdown
                isOpen={dropdowns.dropdown1}
                toggle={() => toggleDropdown("dropdown1")}
                direction="down"
              >
                <DropdownToggle caret color="dark" className="light btn-sm">
                  {SmallButton}
                </DropdownToggle>
                <DropdownMenu className="dropdown-block">
                  <DropdownItem href={Href}>{SmallButton}</DropdownItem>
                  <DropdownItem href={Href}>{VerySmallButton}</DropdownItem>
                  <DropdownItem href={Href}>{ExtraSmallButton}</DropdownItem>
                  <DropdownItem divider />
                  <DropdownItem href={Href}>{ExtraExtraSmall}</DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default DropdownSizing;
