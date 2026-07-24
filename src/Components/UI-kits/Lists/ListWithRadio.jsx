import React from "react";
import { Card, CardBody, Col, Input, Label } from "reactstrap";
import {
  ListsWithRadiosTitle,
  Meditations,
} from "../../../Constant";
import { LI, UL } from "../../../AbstractElements";
import { listWithRadioData } from "../../../Data/UiKitsData/ListsData";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";

const ListWithRadio = () => {
  return (
    <Col xl={4} md={6}>
      <Card>
        <CommonHeaderWithPara
          heading={ListsWithRadiosTitle}
          subTitle={<>Use the <code>{".form-check-input"}</code> to check your radio buttons.</>}
        />
        <CardBody>
          <UL className="main-list-wrapper">
            <LI>
              <Input
                className="me-1 active checkbox-danger"
                id="firstRadio"
                type="radio"
                name="listGroupRadio"
                defaultChecked
              />
              <Label className="mb-0" htmlFor="firstRadio" check>
                {Meditations}
              </Label>
            </LI>
            {listWithRadioData.map((data) => (
              <LI key={data.id}>
                <Input
                  className={`me-1 checkbox-${data.color}`}
                  id={`Radio${data.id}`}
                  type="radio"
                  name="listGroupRadio"
                  defaultChecked
                />
                <Label className="mb-0" htmlFor={`Radio${data.id}`} check>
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
export default ListWithRadio;
