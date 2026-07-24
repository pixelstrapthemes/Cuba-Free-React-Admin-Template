import { ButtonGroup, Card, CardBody, Col, Row } from "reactstrap";
import CommonHeader from "../../../CommonComponent/CommonHeader";
import { Btn } from "../../../AbstractElements";
import { Fragment } from "react";

export default function CommonButtonGroup({ commonButtonsData, leftFill,midFill,rightFill}) {
  return (
    <Fragment>
      {commonButtonsData.map((data, index) => (
        <Col sm={12} key={index}>
          <Card>
            <CommonHeader smallHeading={data.title}/>
            <CardBody className="btn-group-showcase">
              <Row>
                {data.child.map((item, index) => (
                  <Col xxl={4} md={6} sm={12} className={item.colClass?item.colClass:''} key={index}>
                    <ButtonGroup className={item.groupClass ? item.groupClass : ""} key={index}>
                      <Btn className={`${item.buttonClass ? item.buttonClass : ""} ${leftFill && `btn-${item.leftFill}`}`}  outline={item.outline?true:false} color={item.color}  size={item.size ? item.size : ""}>
                        {item.title1}
                      </Btn>
                      <Btn className={`${item.buttonClass ? item.buttonClass : ""} ${midFill && `btn-${item.midFill}`}`} outline={item.outline?true:false} color={item.color} size={item.size ? item.size : ""}>
                        {item.title2}
                      </Btn>
                      <Btn className={`${item.buttonClass ? item.buttonClass : ""} ${rightFill && `btn-${item.rightFill}`}`} outline={item.outline?true:false} color={item.color} size={item.size ? item.size : ""}>
                        {item.title3}
                      </Btn>
                    </ButtonGroup>
                  </Col>
                ))}
              </Row>
            </CardBody>
          </Card>
        </Col>
      ))}
    </Fragment>
  );
}
