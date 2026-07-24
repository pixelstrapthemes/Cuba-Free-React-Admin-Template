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
  Hello,
  How,
  Href,
  JustifyContentsTitle,
  TextLeft,
  What,
} from "../../../Constant";
import { justifyDropdownData } from "../../../Data/UiKitsData/DropdownData";
import CommonDropdown from "./CommonDropdown";

const JustifyContentDropdown = () => {
  const [dropdown, setDropdown] = useState(false);
  const dropdownToggle = () => setDropdown(!dropdown);
  return (
    <Col lg={6}>
      <Card>
        <CommonHeaderWithPara
          heading={JustifyContentsTitle}
          subTitle={<>Use the <code>{"(text-start/text-center/text-end)"}</code> to change dropdown texts.</>}
        />
        <CardBody className="dropdown-basic m-0">
          <div className="common-flex basic-dropdown1">
            <div className="btn-group">
              <Dropdown isOpen={dropdown} toggle={dropdownToggle}>
                <DropdownToggle caret color="primary">{TextLeft}</DropdownToggle>
                <DropdownMenu className="dropdown-block text-start">
                  <DropdownItem href={Href}>{Hello}</DropdownItem>
                  <DropdownItem href={Href}>{How}</DropdownItem>
                  <DropdownItem href={Href}>{What}</DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>
            {justifyDropdownData.map((data) => (
              <CommonDropdown
                caret={true}
                key={data.id}
                buttonColor={data.color}
                buttonText={data.title}
                options={data.menuItems}
                menuClass={data.class}
              />
            ))}
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default JustifyContentDropdown;
