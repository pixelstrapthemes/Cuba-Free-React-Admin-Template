import { Card, CardBody, Col, Row } from "reactstrap";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";
import { LabelText, VariationAddonsEndText, VariationAddonsParagraph1, VariationAddonsTitle } from "../../../../Constant";
import VariationAddonsFormContent from "./VariationAddonsFormContent";
import CommonCardFooter from "../Common/CommonCardFooter";

function VariationAddons() {
  return (
    <Col xl={6}>
      <Card>
        <CommonHeaderWithPara heading={VariationAddonsTitle} 
          subTitle={<>{VariationAddonsParagraph1} <code>&lt;{LabelText}&gt;</code>{VariationAddonsEndText}</>}/>
        <CardBody className="card-wrapper input-radius">
          <Row>
            <Col>
              <VariationAddonsFormContent/>
            </Col>
          </Row>
        </CardBody>
        <CommonCardFooter color1='primary' color2='light' />
      </Card>
    </Col>
  )
};
export default VariationAddons;
