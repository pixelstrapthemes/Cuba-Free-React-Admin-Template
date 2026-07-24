import { Card, CardBody, Col, Row } from "reactstrap";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";
import {
  Class,
  ClassValue,
  VerticalAlignmentText,
  VerticalAlignmentTitle,
  VerticalFooter,
  YouCanUseThe,
} from "../../../Constant";
import { verticalAlignmentData } from "../../../Data/UiKitsData/GridData";
import CommonGridFooter from "./Common/CommonGridFooter";

const VerticalAlignment = () => {
  return (
    <Col sm={12}>
      <Card className="footer-grid">
        <CommonHeaderWithPara
          heading={VerticalAlignmentTitle}
          subTitle={
            <>
              {YouCanUseThe} <code>{"align-items-*"}</code>{" "}
              {VerticalAlignmentText}
            </>
          }
        />
        <CardBody className="grid-showcase mb-0">
          <Row>
            {verticalAlignmentData.map((data) => (
              <Col lg={4} key={data.id}>
                <Row
                  className={`grid-vertical align-items-${data.itemsClass} m-1 g-2 bg-light`}
                >
                  <Col sm={6}>
                    <span className="bg-white">{data.text1}</span>
                  </Col>
                  <Col sm={6}>
                    <span className="bg-white">{data.text2}</span>
                  </Col>
                </Row>
              </Col>
            ))}
          </Row>
        </CardBody>
        <CommonGridFooter
          head1={Class}
          head2={ClassValue}
          code={".align-items-*"}
          data={VerticalFooter}
        />
      </Card>
    </Col>
  );
};
export default VerticalAlignment;
