import React, { useState } from "react";
import { Card, CardBody, Col, Dropdown, DropdownItem, DropdownMenu, DropdownToggle,} from "reactstrap";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";
import { BasicDropdownTitle, Crypto, Dashboard, Ecommerce, Href, Project,} from "../../../Constant";
import CommonDropdown from "./CommonDropdown";
import { basicDropdownData } from "../../../Data/UiKitsData/DropdownData";

const BasicDropdown = () => {
  const [dropdown, setDropdown] = useState(false);
  const dropdownToggle = () => setDropdown(!dropdown);
  return (
    <Col xl={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara
          heading={BasicDropdownTitle}
          subTitle={<>When the <code>{".show"}</code> class starts, dropdown appears. And <code>{".btn-*"}</code> to change button dark background colors.</>}
        />
        <CardBody className="rtl-dropdown basic-dropdown1">
          <div className="common-flex">
            <div className="btn-group">
              <Dropdown isOpen={dropdown} toggle={dropdownToggle}>
                <DropdownToggle caret color="primary">{Dashboard}</DropdownToggle>
                <DropdownMenu className="dropdown-block">
                  <DropdownItem href={Href}>{Project}</DropdownItem>
                  <DropdownItem href={Href}>{Ecommerce}</DropdownItem>
                  <DropdownItem href={Href}>{Crypto}</DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>
            {basicDropdownData.map((data) => (
              <CommonDropdown
                menuClass="dropdown-block"
                caret={true}
                key={data.id}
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
export default BasicDropdown;
