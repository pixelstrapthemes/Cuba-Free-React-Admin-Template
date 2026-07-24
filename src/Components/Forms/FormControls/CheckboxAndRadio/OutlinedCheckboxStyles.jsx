import { Card, CardBody, Col, Input, Label } from "reactstrap";
import { Checked, CheckedSuccessRadio, DarkRadio, MultipleSelectedCodeText, OutlinedCheckboxStylesTitle, RadioToggleButtonsParagraph1, SingleToggle } from "../../../../Constant";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function OutlinedCheckboxStyles() {
  return (
    <Col md={6}>
      <Card>
        <CommonHeaderWithPara heading={OutlinedCheckboxStylesTitle} subTitle={<>{RadioToggleButtonsParagraph1} <code>{MultipleSelectedCodeText}</code></>}/>
        <CardBody className="common-flex main-checkbox-toggle">
          <Input className="btn-check" id="btn-check-outlined" type="checkbox" />
          <Label className="btn btn-outline-info" htmlFor="btn-check-outlined">{SingleToggle}</Label>
          <Input className="btn-check" id="btn-check-2-outlined" type="checkbox" defaultChecked/>
          <Label className="btn btn-outline-danger" htmlFor="btn-check-2-outlined">{Checked}</Label>
          <Input className="btn-check" id="success-outlined" type="radio" name="options-outlined" defaultChecked/>
          <Label className="btn btn-outline-success" htmlFor="success-outlined">{CheckedSuccessRadio}</Label>
          <Input className="btn-check" id="danger-outlined" type="radio" name="options-outlined"/>
          <Label className="btn btn-outline-dark" htmlFor="danger-outlined"> {DarkRadio}</Label>
        </CardBody>
      </Card>
    </Col>
  );
}
