import React from "react";
import { Card, CardBody, Col, Row } from "reactstrap";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";
import { Class, ClassValue, OrderEndText, OrderFooter, OrderTitle, Using } from "../../../Constant";
import CommonGridFooter from "./Common/CommonGridFooter";
import { orderData } from "../../../Data/UiKitsData/GridData";

const Order = () => {
  return (
    <Col sm={12}>
      <Card className="footer-grid">
        <CommonHeaderWithPara
          heading={OrderTitle}
          subTitle={
            <>
              {Using} <code>{".order"}</code> {OrderEndText}
            </>
          }
        />
        <CardBody className="grid-showcase nesting-grid">
          <Row className="g-2">
            {orderData.map((data) => (
              <div className={`${data.colClass} order-${data.orderClass}`} key={data.id}>
                <span>{data.text}</span>
              </div>
            ))}
          </Row>
        </CardBody>
        <CommonGridFooter head1={Class} head2={ClassValue} code={".order-*"} data={OrderFooter} />
      </Card>
    </Col>
  );
};
export default Order;
