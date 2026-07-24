import React from "react";
import { Card, CardBody, Col, Row } from "reactstrap";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";
import { Class, ClassValue, GridClass, OffsetText1, OffsetTitle } from "../../../Constant";
import { offsetData } from "../../../Data/UiKitsData/GridData";
import CommonGridFooter from "./Common/CommonGridFooter";

const Offset = () => {
  return (
    <Col sm={12}>
      <Card className="footer-grid">
        <CommonHeaderWithPara
          heading={OffsetTitle}
          subTitle={
            <>
              {OffsetText1} <code>{".offset-*"}</code> {GridClass}
            </>
          }
        />
        <CardBody className="grid-showcase nesting-grid">
          <Row className="g-2">
            {offsetData.map((data) => (
              <div className={`${data.colClass} ${data.offsetClass2} offset-${data.offsetClass}`} key={data.id}>
                <span>{data.text}</span>
              </div>
            ))}
          </Row>
        </CardBody>
        <CommonGridFooter head1={Class} head2={ClassValue} code={".offset-*"} data={"1 / 2 / ... / 11 / 12"} />
      </Card>
    </Col>
  );
};
export default Offset;
