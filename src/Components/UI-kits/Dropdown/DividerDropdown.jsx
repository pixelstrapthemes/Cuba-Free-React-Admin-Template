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
  Bag,
  Clothes,
  DividerDropdownTitle,
  Href,
  SeparatedLink,
  Shoes,
  Wishlist,
} from "../../../Constant";
import { dividerDropdownData } from "../../../Data/UiKitsData/DropdownData";
import CommonDropdown from "./CommonDropdown";

const DividerDropdown = () => {
  const [dropdown, setDropdown] = useState(false);
  const dropdownToggle = () => setDropdown(!dropdown);
  return (
    <Col md={6}>
      <Card>
        <CommonHeaderWithPara
          heading={DividerDropdownTitle}
          subTitle={<>When the <code>{".show"}</code> class starts, dropdown appears. And <code>{".dropdown-divider"}</code> to change dropdown section.</>}
        />
        <CardBody className="rtl-dropdown">
          <div className="common-flex basic-dropdown1">
            <div className="btn-group">
              <Dropdown
                isOpen={dropdown}
                toggle={dropdownToggle}
                direction="down"
              >
                <DropdownToggle caret color="success" className="rounded-pill">
                  {Wishlist}
                </DropdownToggle>
                <DropdownMenu className="dropdown-block">
                  <DropdownItem href={Href}>{Shoes}</DropdownItem>
                  <DropdownItem href={Href}>{Bag}</DropdownItem>
                  <DropdownItem href={Href}>{Clothes}</DropdownItem>
                  <DropdownItem divider></DropdownItem>
                  <DropdownItem href={Href}>{SeparatedLink}</DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>
            {dividerDropdownData.map((data) => (
              <CommonDropdown
                caret={true}
                key={data.id}
                direction={data.direction}
                buttonClass={data.class}
                buttonColor={data.color}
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
export default DividerDropdown;
