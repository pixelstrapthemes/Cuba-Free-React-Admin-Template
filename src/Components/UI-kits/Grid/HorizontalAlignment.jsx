import React from "react";
import { Card, CardBody, Col, Row } from "reactstrap";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";
import {
  Class,
  ClassValue,
  HorizontalAlignmentText,
  HorizontalAlignmentTitle,
  HorizontalFooter,
  YouCanUseThe,
} from "../../../Constant";
import { verticalAlignmentData } from "../../../Data/UiKitsData/GridData";
import CommonGridFooter from "./Common/CommonGridFooter";

const HorizontalAlignment = () => {
  return (
    <Col sm={12}>
      <Card className="footer-grid">
        <CommonHeaderWithPara
          heading={HorizontalAlignmentTitle}
          subTitle={
            <>
              {YouCanUseThe} <code>{"justify-content-*"}</code>
              {HorizontalAlignmentText}{" "}
            </>
          }
        />
        <CardBody className="grid-showcase grid-align">
          {verticalAlignmentData.map((data) => (
            <Row
              className={`justify-content-${data.itemsClass} bg-light`}
              key={data.id}
            >
              <Col sm={5}>
                <span className="bg-white text-dark">{data.text1}</span>
              </Col>
              <Col sm={5}>
                <span className="bg-white text-dark">{data.text2}</span>
              </Col>
            </Row>
          ))}
        </CardBody>
        <CommonGridFooter
          head1={Class}
          head2={ClassValue}
          code={".justify-content-*"}
          data={HorizontalFooter}
        />
      </Card>
    </Col>
  );
};
export default HorizontalAlignment;
