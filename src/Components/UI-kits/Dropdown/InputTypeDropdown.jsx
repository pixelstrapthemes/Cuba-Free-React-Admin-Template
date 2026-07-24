import React, { useState } from "react";
import {
  ButtonGroup,
  Card,
  CardBody,
  Col,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
  Input,
  InputGroup,
  InputGroupText,
} from "reactstrap";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";
import { InputTypeTitle, Inputs } from "../../../Constant";

const InputTypeDropdown = () => {
  const [dropdown, setDropdown] = useState(false);
  const dropdownToggle = () => setDropdown(!dropdown);

  const stopPropagation = (e) => {
    e.stopPropagation();
  };
  return (
    <Col xl={4} sm={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara
          heading={InputTypeTitle}
          subTitle={<>Use the checkbox using dropdown <code>{"(type='checkbox'/'radio')."}</code>.</>}
        />
        <CardBody>
          <div className="common-flex input-dropdown">
            <ButtonGroup>
              <Dropdown isOpen={dropdown} toggle={dropdownToggle}>
                <DropdownToggle color="warning">{Inputs}</DropdownToggle>
                <DropdownMenu className="dropdown-block dropdown-wrapper dark-input-type">
                  <DropdownItem>
                    <InputGroup className="rounded-0 border-0 shadow-none">
                      <InputGroupText className="p-0 gap-2">
                        <Input
                          className="mt-0"
                          type="checkbox"
                          onClick={stopPropagation}
                        />
                        <span>Default checkbox</span>
                      </InputGroupText>
                    </InputGroup>
                  </DropdownItem>
                  <DropdownItem>
                    <InputGroup className="rounded-0 border-0 shadow-none">
                      <InputGroupText className="p-0 gap-2">
                        <Input
                          className="mt-0"
                          type="radio"
                          onClick={stopPropagation}
                        />
                        <span>Default radio</span>
                      </InputGroupText>
                    </InputGroup>
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </ButtonGroup>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default InputTypeDropdown;
