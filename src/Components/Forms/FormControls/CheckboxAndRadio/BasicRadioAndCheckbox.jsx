import { Card, CardBody, Col, Row } from "reactstrap";
import { BasicRadioAndCheckboxEndText, BasicRadioAndCheckboxTitle, FormCheckInlineCodeText, UseTheText } from "../../../../Constant";
import BasicRadioContent from "./BasicRadioContent";
import BasicCheckboxContent from "./BasicCheckboxContent";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function BasicRadioAndCheckbox() {
  return (
    <Col xl={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara heading={BasicRadioAndCheckboxTitle} 
            subTitle={<>{UseTheText} <code>{FormCheckInlineCodeText}</code> {BasicRadioAndCheckboxEndText}</>}/>
        <CardBody>
          <Row className="g-3">
            <BasicCheckboxContent/>
            <BasicRadioContent/>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
}
