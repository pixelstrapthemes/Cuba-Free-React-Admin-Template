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
  TextButton,
  TextButtonPara1,
  TextButtonPara2,
  UniqueDropdownPara,
  UniqueDropdownTitle,
} from "../../../Constant";
import UniqueDropdownForm from "./UniqueDropdownForm";
import { P } from "../../../AbstractElements";

const UniqueDropdown = () => {
  const [dropdown1, setDropdown1] = useState(false);
  const dropdownToggle1 = () => setDropdown1(!dropdown1);
  return (
    <Col sm={6}>
      <Card>
        <CommonHeaderWithPara
          heading={UniqueDropdownTitle}
          subTitle={UniqueDropdownPara}
        />
        <CardBody className="rtl-dropdown">
          <div className="common-flex dropdown-form-wrapper">
            <div className="btn-group">
              <UniqueDropdownForm />
            </div>
            <div className="btn-group">
              <Dropdown isOpen={dropdown1} toggle={dropdownToggle1}>
                <DropdownToggle caret color="dark">{TextButton}</DropdownToggle>
                <DropdownMenu className="p-4 form-wrapper">
                  <P>{TextButtonPara1}</P>
                  <P className="mb-0">{TextButtonPara2} </P>
                </DropdownMenu>
              </Dropdown>
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default UniqueDropdown;
