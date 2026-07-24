import React from "react";
import { Card, CardBody, Col, Row } from "reactstrap";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";
import { AndSetOf, Column, NestingText1, NestingText2, NestingTitle } from "../../../Constant";
import NestingMidColumn from "./NestingMidColumn";

const Nesting = () => {
  return (
    <Col sm={12}>
      <Card>
        <CommonHeaderWithPara
          heading={NestingTitle}
          subTitle={
            <>
              {NestingText1} <code>{".row"}</code> {AndSetOf}
              <code>{".col-sm-*"}</code> {NestingText2} <code>{".col-sm-*"}</code> {Column}.{" "}
            </>
          }
        />
        <CardBody className="grid-showcase nesting-grid">
          <Row className="g-3">
            <Col sm={3}>
              <span>{"Level 1: .col-3"}</span>
            </Col>
            <NestingMidColumn />
            <Col sm={4}>
              <span>{"Level 2: .col-4 "}</span>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};
export default Nesting;
