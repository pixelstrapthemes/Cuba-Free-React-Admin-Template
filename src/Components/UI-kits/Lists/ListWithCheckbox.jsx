import React from "react";
import { Card, CardBody, Col, Input, Label } from "reactstrap";
import {
  AutoStart,
  ListsWithCheckboxTitle,
} from "../../../Constant";
import { LI, UL } from "../../../AbstractElements";
import { listWithCheckboxData } from "../../../Data/UiKitsData/ListsData";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";

const ListWithCheckbox = () => {
  return (
    <Col xl={4} md={6}>
      <Card>
        <CommonHeaderWithPara
          heading={ListsWithCheckboxTitle}
          subTitle={<>Use the <code>{".form-check-input"}</code> to check your checkbox.</>}
        />
        <CardBody className="dark-list">
          <UL className="main-list-wrapper">
            <LI>
              <Input
                className="me-2 checkbox-primary active"
                id="firstCheckbox"
                type="checkbox"
                value=""
              />
              <Label className="txt-primary mb-0" htmlFor="firstCheckbox" check>
                {AutoStart}
              </Label>
            </LI>
            {listWithCheckboxData.map((data) => (
              <LI key={data.id}>
                <Input
                  className={`me-2 checkbox-${data.color}`}
                  id={`${data.id}`}
                  type="checkbox"
                  value=""
                />
                <Label className={`txt-${data.color} mb-0`} htmlFor={`${data.id}`} check>
                  {data.label}
                </Label>
              </LI>
            ))}
          </UL>
        </CardBody>
      </Card>
    </Col>
  );
};
export default ListWithCheckbox;
