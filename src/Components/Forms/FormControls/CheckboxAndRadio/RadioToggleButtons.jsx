import { Card, CardBody, Col, Input, Label } from "reactstrap";
import { Checked, Disabled, OneSelectedCodeText, Radio, RadioToggleButtonsParagraph1, RadioToggleButtonsTitle } from "../../../../Constant";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function RadioToggleButtons() {
  return (
    <Col md={6}>
      <Card>
        <CommonHeaderWithPara heading={RadioToggleButtonsTitle} subTitle={<>{RadioToggleButtonsParagraph1} <code>{OneSelectedCodeText}</code></>}/>
        <CardBody className="common-flex main-radio-toggle">
          <Input className="btn-check radio-light-secondary" id="option1" type="radio" name="options" defaultChecked/>
          <Label className="btn list-light-secondary" for="option1"> {Checked}</Label>
          <Input className="btn-check radio-light-secondary" id="option2" type="radio" name="options"/>
          <Label className="btn list-light-secondary" for="option2">  {Radio}</Label>
          <Input className="btn-check radio-light-secondary" id="option3" type="radio" name="options" disabled/>
          <Label className="btn list-light-secondary" for="option3">{Disabled}</Label>
          <Input className="btn-check radio-light-secondary" id="option4" type="radio" name="options"/>
          <Label className="btn list-light-secondary" for="option4"> {Radio} </Label>
        </CardBody>
      </Card>
    </Col>
  );
}
