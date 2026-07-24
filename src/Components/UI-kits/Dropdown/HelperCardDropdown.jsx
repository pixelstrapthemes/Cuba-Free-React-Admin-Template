import React, { useState } from "react";
import {
  Card,
  CardBody,
  Col,
  Dropdown,
  DropdownMenu,
  DropdownToggle,
} from "reactstrap";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";
import {
  HelperCard,
  HelperCardTitle,
  LearnMore,
  LearnMorePara,
} from "../../../Constant";
import { H6, P } from "../../../AbstractElements";
import { helperCardDropdownData } from "../../../Data/UiKitsData/DropdownData";

const HelperCardDropdown = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const toggleDropdown = (dropdownId) => {
    setActiveDropdown((prevDropdown) =>
      prevDropdown === dropdownId ? null : dropdownId
    );
  };
  return (
    <Col xl={6}>
      <Card>
        <CommonHeaderWithPara
          heading={HelperCardTitle}
          subTitle={<>When the <code>{".show"}</code> class starts, dropdown appears.</>}
        />
        <CardBody className="rtl-dropdown">
          <div className="common-flex main-helper-card">
            <div className="btn-group">
              <Dropdown
                isOpen={activeDropdown === "helperCard"}
                toggle={() => toggleDropdown("helperCard")}
              >
                <DropdownToggle caret color="secondary">{HelperCard}</DropdownToggle>
                <DropdownMenu className="dropdown-block p-3 dark-form">
                  <H6 className="fs-6 pb-2">{LearnMore}</H6>
                  <P className="dropdown-item helper-truncate">
                    {LearnMorePara}
                  </P>
                </DropdownMenu>
              </Dropdown>
            </div>
            {helperCardDropdownData.map((data) => (
              <div className="btn-group" key={data.id}>
                <Dropdown
                  isOpen={activeDropdown === data.id}
                  toggle={() => toggleDropdown(data.id)}
                >
                  <DropdownToggle caret color={data.color}>
                    {data.title}
                  </DropdownToggle>
                  <DropdownMenu className="dropdown-block p-3 dark-form">
                    <H6 className="fs-6 pb-2">{data.head}</H6>
                    <P className="dropdown-item helper-truncate">{data.para}</P>
                  </DropdownMenu>
                </Dropdown>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default HelperCardDropdown;
