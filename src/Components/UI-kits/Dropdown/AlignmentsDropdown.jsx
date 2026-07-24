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
  Alignments,
  BeCareful,
  Beware,
  Href,
  Notifications,
  WarningTop,
} from "../../../Constant";
import { alignmentDropdownData } from "../../../Data/UiKitsData/DropdownData";
import CommonDropdown from "./CommonDropdown";

const AlignmentsDropdown = () => {
  const [dropdown, setDropdown] = useState(false);
  const dropdownToggle = () => setDropdown(!dropdown);
  return (
    <Col lg={6}>
      <Card>
        <CommonHeaderWithPara heading={Alignments} subTitle={<>Use the <code>{"(dropstart/dropup/dropend)"}</code> this class through change dropdown directions.</>} />
        <CardBody className="rtl-dropdown">
          <div className="common-flex basic-dropdown1">
            <div className="btn-group dropup">
              <Dropdown
                isOpen={dropdown}
                toggle={dropdownToggle}
                direction="up"
              >
                <DropdownToggle caret color="warning">{WarningTop}</DropdownToggle>
                <DropdownMenu className="dropdown-block">
                  <DropdownItem href={Href}>{BeCareful}</DropdownItem>
                  <DropdownItem href={Href}>{Notifications}</DropdownItem>
                  <DropdownItem href={Href}>{Beware}</DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>
            {alignmentDropdownData.map((data) => (
              <CommonDropdown
                caret={true}
                key={data.id}
                direction={data.direction}
                buttonColor={data.color}
                groupClass={data.groupClass}
                buttonText={data.title}
                options={data.menuItems}
                menuClass={data.menuClass}
              />
            ))}
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default AlignmentsDropdown;
