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
  Dark,
  Href,
  Light,
  Lighter,
  Primary,
  RoundedDropdownTitle,
} from "../../../Constant";
import CommonDropdown from "./CommonDropdown";
import { roundedDropdownData } from "../../../Data/UiKitsData/DropdownData";

const RoundedDropdown = () => {
  const [dropdown, setDropdown] = useState(false);
  const dropdownToggle = () => setDropdown(!dropdown);
  return (
    <Col xl={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara
          heading={RoundedDropdownTitle}
          subTitle={<>When the <code>{".show"}</code> class starts, dropdown appears. And <code>{".rounded-pill"}</code> to change rounded dropdowns.</>}
        />
        <CardBody className="rtl-dropdown basic-dropdown1">
          <div className="common-flex">
            <div className="btn-group">
              <Dropdown isOpen={dropdown} toggle={dropdownToggle}>
                <DropdownToggle caret color="primary" className="rounded-pill">
                  {Primary}
                </DropdownToggle>
                <DropdownMenu className="dropdown-block">
                  <DropdownItem href={Href}>{Dark}</DropdownItem>
                  <DropdownItem href={Href}>{Light}</DropdownItem>
                  <DropdownItem href={Href}>{Lighter}</DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>
            {roundedDropdownData.map((data) => (
              <CommonDropdown
                key={data.id}
                caret={true}
                menuClass="dropdown-block"
                buttonColor={data.color}
                buttonClass={data.class}
                buttonText={data.title}
                options={data.menuItems}
              />
            ))}
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default RoundedDropdown;
