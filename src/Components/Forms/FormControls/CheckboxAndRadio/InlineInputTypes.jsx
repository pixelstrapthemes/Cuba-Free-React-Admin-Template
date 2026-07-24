import { Card, CardBody, Col, Row } from "reactstrap";
import { FormCheckCodeText, FormCheckInlineCodeText, InlineInputTypesParagraph1, InlineInputTypesTitle, ToAnyText } from "../../../../Constant";
import InlineCheckboxRadio from "./InlineCheckboxRadio";
import InlineSwitches from "./InlineSwitches";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function InlineInputTypes() {
  return (
    <Col xs={12}>
    <Card>
      <CommonHeaderWithPara heading={InlineInputTypesTitle} 
        subTitle={<>{InlineInputTypesParagraph1} <code>{FormCheckInlineCodeText}</code> {ToAnyText} <code>{FormCheckCodeText}</code>.</>}/>
      <CardBody>
        <Row className="g-3">
          <InlineCheckboxRadio/>
          <InlineSwitches/>
        </Row>
      </CardBody>
    </Card>
  </Col>
  )
}
